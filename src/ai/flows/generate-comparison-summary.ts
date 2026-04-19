'use server';
/**
 * @fileOverview A Genkit flow for generating a concise, plain-language summary comparing multiple electronic devices.
 *
 * - generateComparisonSummary - A function that handles the device comparison summary generation process.
 * - GenerateComparisonSummaryInput - The input type for the generateComparisonSummary function.
 * - GenerateComparisonSummaryOutput - The return type for the generateComparisonSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DeviceSpecificationsSchema = z
  .record(z.string(), z.any())
  .describe('A key-value pair object representing the device specifications.');

const DeviceSchema = z.object({
  name: z.string().describe('The name of the device (e.g., "iPhone 15 Pro").'),
  specifications: DeviceSpecificationsSchema,
});

const GenerateComparisonSummaryInputSchema = z
  .array(DeviceSchema)
  .min(2)
  .max(3)
  .describe(
    'An array of 2 to 3 devices, each with its name and detailed specifications, for comparison.'
  );
export type GenerateComparisonSummaryInput = z.infer<
  typeof GenerateComparisonSummaryInputSchema
>;

const GenerateComparisonSummaryOutputSchema = z
  .string()
  .describe(
    'A concise, plain-language summary comparing the selected devices, highlighting key differences, advantages, and ideal use cases.'
  );
export type GenerateComparisonSummaryOutput = z.infer<
  typeof GenerateComparisonSummaryOutputSchema
>;

export async function generateComparisonSummary(
  input: GenerateComparisonSummaryInput
): Promise<GenerateComparisonSummaryOutput> {
  return generateComparisonSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateComparisonSummaryPrompt',
  input: { schema: GenerateComparisonSummaryInputSchema },
  output: { schema: GenerateComparisonSummaryOutputSchema },
  prompt: `You are an expert electronics reviewer and comparison specialist.

Your task is to analyze the provided device specifications and generate a concise, plain-language summary comparing them. Focus on the key differences, advantages of each device, and their ideal use cases. The summary should be easy to understand for a non-technical audience and help them quickly decide which device best suits their needs.

Here are the devices to compare:

{{#each this}}
Device Name: {{{name}}}
Specifications:
{{#each specifications}}
  - {{{@key}}}: {{{this}}}
{{/each}}

{{/each}}

Generate your comparison summary now, highlighting key differences, advantages, and ideal use cases for each device. Ensure the summary is clear, objective, and no longer than 300 words.`,
});

const generateComparisonSummaryFlow = ai.defineFlow(
  {
    name: 'generateComparisonSummaryFlow',
    inputSchema: GenerateComparisonSummaryInputSchema,
    outputSchema: GenerateComparisonSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
