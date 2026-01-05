
'use server';

import { z } from 'zod';
import { firestore } from '@/firebase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

// IMPORTANT: MOCK DATA - Replace with actual companyId from session/auth
const companyId = 'acme-company-123';

const CustomerSchema = z.object({
  fullname: z.string().min(3, 'Full name must be at least 3 characters.'),
  email: z.string().email('Invalid email address.'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits.'),
  address: z.string().optional(),
  city: z.string().optional(),
  idType: z.string().optional(),
  idNumber: z.string().optional(),
  driverLicenseNumber: z.string().optional(),
  driverLicenseExpiry: z.string().optional(),
  driverLicenseIssueDate: z.string().optional(),
  blacklistStatus: z.enum(['none', 'blocked']),
  blacklistReason: z.string().optional(),
  rating: z.coerce.number().min(1).max(5),
  notes: z.string().optional(),
});

export type CustomerFormState = {
  errors?: {
    fullname?: string[];
    email?: string[];
    phone?: string[];
    address?: string[];
    city?: string[];
    idType?: string[];
    idNumber?: string[];
    driverLicenseNumber?: string[];
    driverLicenseExpiry?: string[];
    driverLicenseIssueDate?: string[];
    rating?: string[];
    _form?: string[];
  };
  message?: string;
};

export async function createCustomerAction(
  prevState: CustomerFormState,
  formData: FormData
): Promise<CustomerFormState> {
  const validatedFields = CustomerSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation Error: Please check the fields.',
    };
  }

  try {
    const newCustomerRef = firestore.collection(`companies/${companyId}/customers`).doc();
    await newCustomerRef.set({
      id: newCustomerRef.id,
      companyId,
      ...validatedFields.data,
    });
  } catch (e: any) {
    console.error('Error creating customer:', e);
    return { message: e.message || 'Database Error: Failed to create customer.' };
  }

  revalidatePath('/dashboard/customers');
  redirect('/dashboard/customers');
}

export async function updateCustomerAction(
  customerId: string,
  prevState: CustomerFormState,
  formData: FormData
): Promise<CustomerFormState> {
  const validatedFields = CustomerSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation Error: Please check the fields.',
    };
  }
  
  try {
    const customerRef = firestore.doc(`companies/${companyId}/customers/${customerId}`);
    await customerRef.update({
      ...validatedFields.data,
    });
  } catch (e: any) {
    console.error('Error updating customer:', e);
    return { message: e.message || 'Database Error: Failed to update customer.' };
  }

  revalidatePath(`/dashboard/customers/${customerId}/edit`);
  revalidatePath('/dashboard/customers');
  redirect('/dashboard/customers');
}
