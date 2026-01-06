
'use server';

import { firestore } from '@/firebase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createVehicle, deleteVehicle, updateVehicle } from '@/firebase/vehicles';
import type { VehicleFormState } from '@/lib/types';
import { VehicleSchema } from '@/lib/types';

// IMPORTANT: MOCK DATA - Replace with actual companyId and branchId from session
const companyId = 'demo-company';
const branchId = 'demo-branch';

export async function createVehicleAction(
  prevState: VehicleFormState,
  formData: FormData
): Promise<VehicleFormState> {

  const validatedFields = VehicleSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation Error: Please check the fields.',
    };
  }
  
  const data = validatedFields.data;

  try {
     // NOTE: This check has a potential race condition.
     // For guaranteed uniqueness, a Cloud Function or a more complex transaction is needed.
    const uniquenessCheck = await firestore.collection(`companies/${companyId}/branches/${branchId}/vehicles`)
                                    .where('licensePlate', '==', data.licensePlate)
                                    .limit(1)
                                    .get();

    if (!uniquenessCheck.isEmpty) {
      return {
        errors: { licensePlate: ['This license plate is already in use.'] },
        message: 'License plate must be unique.',
      };
    }

    await createVehicle(companyId, branchId, {
      ...data,
      // Add mock image data until storage is implemented
      imageUrl: `https://picsum.photos/seed/${data.vin}/400/400`,
      imageHint: `${data.make} ${data.model}`
    });
  } catch (e: any) {
    console.error('Error creating vehicle:', e);
    return {
      message: e.message || 'Database Error: Failed to create vehicle.',
    };
  }

  revalidatePath('/dashboard/vehicles');
  redirect('/dashboard/vehicles');
}

export async function updateVehicleAction(
  vehicleId: string,
  prevState: VehicleFormState,
  formData: FormData
): Promise<VehicleFormState> {
   const validatedFields = VehicleSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation Error: Please check the fields.',
    };
  }

  const data = validatedFields.data;

  try {
    // NOTE: This check also has a potential race condition.
    const uniquenessCheck = await firestore.collection(`companies/${companyId}/branches/${branchId}/vehicles`)
                                    .where('licensePlate', '==', data.licensePlate)
                                    .get();
    
    // Check if the license plate is used by another vehicle
    if (!uniquenessCheck.isEmpty && uniquenessCheck.docs.some(doc => doc.id !== vehicleId)) {
       return {
        errors: { licensePlate: ['This license plate is already in use.'] },
        message: 'License plate must be unique.',
      };
    }

    await updateVehicle(companyId, branchId, vehicleId, data);
  } catch (e: any) {
    console.error('Error updating vehicle:', e);
    return {
        message: e.message || 'Database Error: Failed to update vehicle.',
    };
  }
  
  revalidatePath('/dashboard/vehicles');
  redirect('/dashboard/vehicles');
}

export async function deleteVehicleAction(vehicleId: string) {
    try {
        await deleteVehicle(companyId, branchId, vehicleId);
    } catch (e: any) {
        console.error('Error deleting vehicle:', e);
        return { message: e.message || 'Database Error: Failed to delete vehicle.' };
    }
    revalidatePath('/dashboard/vehicles');
}
