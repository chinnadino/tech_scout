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

// Internal schemas for the prompt to ensure robust structured output
const PromptInputSchema = z.object({
  devices: GenerateComparisonSummaryInputSchema,
});

const PromptOutputSchema = z.object({
  summary: z.string().describe('The detailed comparison summary.'),
});

const prompt = ai.definePrompt({
  name: 'generateComparisonSummaryPrompt',
  input: { schema: PromptInputSchema },
  output: { schema: PromptOutputSchema },
  prompt: `You are an expert electronics reviewer and comparison specialist at TechScout.

Your task is to analyze the provided device specifications and generate a concise, plain-language summary comparing them. 

Focus on:
1. Key engineering differences (e.g., Display tech, PWM Dimming, TGP, NPU performance).
2. Practical advantages of each device based on their specs.
3. Ideal use cases for each (e.g., "Best for creative professionals", "Best for competitive gaming", "Best for power-efficient mobility").

The summary should be easy to understand but technically accurate. Use the Indian context where appropriate (e.g., pricing in INR).

Devices to compare:
{{#each devices}}
Device Name: {{{name}}}
Specifications:
{{#each specifications}}
  - {{{@key}}}: {{{this}}}
{{/each}}

{{/each}}

Generate your comparison summary now, highlighting key differences, advantages, and ideal use cases for each device. Ensure the summary is clear, objective, and roughly 250-300 words.`,
});

export async function generateComparisonSummary(
  input: GenerateComparisonSummaryInput
): Promise<GenerateComparisonSummaryOutput> {
  return generateComparisonSummaryFlow(input);
}

const generateComparisonSummaryFlow = ai.defineFlow(
  {
    name: 'generateComparisonSummaryFlow',
    inputSchema: GenerateComparisonSummaryInputSchema,
    outputSchema: GenerateComparisonSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt({ devices: input });
    if (!output?.summary) {
      throw new Error('AI failed to generate a summary.');
    }
    return output.summary;
  }
);
