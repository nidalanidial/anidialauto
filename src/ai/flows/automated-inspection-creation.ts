'use server';

/**
 * @fileOverview Automatically generates vehicle inspection checklists tailored to a specific vehicle,
 * incorporating its prior damage history.
 *
 * - generateInspectionChecklist - A function that generates the inspection checklist.
 * - GenerateInspectionChecklistInput - The input type for the generateInspectionChecklist function.
 * - GenerateInspectionChecklistOutput - The return type for the generateInspectionChecklist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInspectionChecklistInputSchema = z.object({
  vehicleId: z.string().describe('The ID of the vehicle to generate the inspection checklist for.'),
  priorDamageHistory: z
    .string()
    .describe('A description of the vehicle prior damage history.'),
});
export type GenerateInspectionChecklistInput = z.infer<typeof GenerateInspectionChecklistInputSchema>;

const GenerateInspectionChecklistOutputSchema = z.object({
  checklist: z.string().describe('The generated inspection checklist.'),
});
export type GenerateInspectionChecklistOutput = z.infer<typeof GenerateInspectionChecklistOutputSchema>;

export async function generateInspectionChecklist(
  input: GenerateInspectionChecklistInput
): Promise<GenerateInspectionChecklistOutput> {
  return generateInspectionChecklistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInspectionChecklistPrompt',
  input: {schema: GenerateInspectionChecklistInputSchema},
  output: {schema: GenerateInspectionChecklistOutputSchema},
  prompt: `You are an expert vehicle inspector.

  Generate a detailed vehicle inspection checklist tailored to the specific vehicle, incorporating its prior damage history to ensure a thorough inspection.
  Vehicle ID: {{{vehicleId}}}
  Prior Damage History: {{{priorDamageHistory}}}
  Checklist:
  `,
});

const generateInspectionChecklistFlow = ai.defineFlow(
  {
    name: 'generateInspectionChecklistFlow',
    inputSchema: GenerateInspectionChecklistInputSchema,
    outputSchema: GenerateInspectionChecklistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
