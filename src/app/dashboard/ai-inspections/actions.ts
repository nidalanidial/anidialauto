'use server';

import {
  generateInspectionChecklist,
  type GenerateInspectionChecklistInput,
} from '@/ai/flows/automated-inspection-creation';
import { z } from 'zod';

const formSchema = z.object({
  vehicleId: z.string().min(1, 'Please select a vehicle.'),
  priorDamageHistory: z.string().min(10, 'Please provide some damage history.'),
});

export async function createInspectionAction(prevState: any, formData: FormData) {
  const validatedFields = formSchema.safeParse({
    vehicleId: formData.get('vehicleId'),
    priorDamageHistory: formData.get('priorDamageHistory'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
      checklist: null,
    };
  }
  
  try {
    const input: GenerateInspectionChecklistInput = validatedFields.data;
    const result = await generateInspectionChecklist(input);
    return {
      message: 'Checklist generated successfully.',
      errors: null,
      checklist: result.checklist,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to generate checklist. Please try again.',
      errors: null,
      checklist: null,
    };
  }
}
