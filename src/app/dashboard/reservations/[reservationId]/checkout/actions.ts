
'use server';

import { z } from 'zod';
import { firestore } from '@/firebase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { runTransaction } from 'firebase/firestore';

// IMPORTANT: MOCK DATA - Replace with actual companyId and branchId from session
const companyId = 'acme-company-123';
const branchId = 'main-branch-456';

const CheckoutSchema = z.object({
  reservationId: z.string().min(1),
  customerId: z.string().min(1),
  vehicleId: z.string().min(1),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  checkoutOdometerKm: z.coerce.number().min(0, 'Odometer reading cannot be negative.'),
  checkoutFuelLevel: z.coerce.number().min(0).max(100, 'Fuel level must be between 0 and 100.'),
  dailyRate: z.coerce.number().min(0, 'Daily rate must be positive.'),
  depositAmount: z.coerce.number().min(0, 'Deposit must be positive.'),
  termsAndConditions: z.string().min(10, 'Terms and conditions are required.'),
});

export type CheckoutFormState = {
  errors?: {
    checkoutOdometerKm?: string[];
    checkoutFuelLevel?: string[];
    dailyRate?: string[];
    depositAmount?: string[];
    termsAndConditions?: string[];
    _form?: string[];
  };
  message?: string;
};

export async function checkoutAction(
  prevState: CheckoutFormState,
  formData: FormData
): Promise<CheckoutFormState> {
  const validatedFields = CheckoutSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation Error: Please check the fields.',
    };
  }

  const {
    reservationId,
    customerId,
    vehicleId,
    startDate,
    endDate,
    checkoutOdometerKm,
    checkoutFuelLevel,
    dailyRate,
    depositAmount,
    termsAndConditions
  } = validatedFields.data;

  try {
    await runTransaction(firestore, async (transaction) => {
        const reservationRef = firestore.doc(`companies/${companyId}/branches/${branchId}/reservations/${reservationId}`);
        const vehicleRef = firestore.doc(`companies/${companyId}/branches/${branchId}/vehicles/${vehicleId}`);
        const agreementRef = firestore.collection(`companies/${companyId}/branches/${branchId}/rental_agreements`).doc();

        // 1. Read the current state of the vehicle
        const vehicleDoc = await transaction.get(vehicleRef);
        if (!vehicleDoc.exists()) {
            throw new Error("Vehicle does not exist.");
        }
        
        // 2. Create the new RentalAgreement
        const newAgreement = {
            id: agreementRef.id,
            companyId,
            branchId,
            customerId,
            vehicleId,
            startDate,
            endDate,
            agreementDate: new Date().toISOString(),
            checkoutAt: new Date().toISOString(),
            checkoutOdometerKm,
            checkoutFuelLevel,
            termsAndConditions,
            totalAmount: 0, // Will be calculated on check-in
        };
        transaction.set(agreementRef, newAgreement);

        // 3. Update the vehicle status and mileage
        transaction.update(vehicleRef, { 
            status: 'rented',
            mileage: checkoutOdometerKm
        });

        // 4. Update the reservation to link to the agreement and change status
        transaction.update(reservationRef, { 
            rentalAgreementId: agreementRef.id,
            status: 'Active'
        });
    });

  } catch (e: any) {
    console.error('Checkout Transaction Failed:', e);
    return { 
        message: e.message || 'Database Error: Failed to perform checkout.' ,
        errors: { _form: [e.message] }
    };
  }

  revalidatePath('/dashboard/reservations');
  revalidatePath('/dashboard/vehicles');
  redirect('/dashboard/reservations');
}

    