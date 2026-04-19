'use server';
/**
 * @fileOverview A Genkit flow for generating a structured, high-impact technical comparison summary.
 *
 * - generateComparisonSummary - A function that handles the structured device comparison process.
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

const AnalysisSchema = z.object({
  verdict: z.string().describe('A sharp, 1-sentence technical bottom-line.'),
  differentiators: z.array(z.object({
    name: z.string(),
    killerFeature: z.string().describe('The single biggest engineering advantage.'),
    bottleneck: z.string().describe('The primary technical trade-off or limitation.')
  })),
  recommendation: z.string().describe('A concise summary of who should buy which device.')
});

export type GenerateComparisonSummaryOutput = z.infer<typeof AnalysisSchema>;

const prompt = ai.definePrompt({
  name: 'generateComparisonSummaryPrompt',
  input: { schema: z.object({ devices: GenerateComparisonSummaryInputSchema }) },
  output: { schema: AnalysisSchema },
  prompt: `You are the TechScout Lead Analyst. Analyze these devices and provide a high-density, "no-fluff" technical summary.

Your response must be structured, objective, and focus on raw engineering metrics (PWM, TGP, NPU, Display Tech).

Devices to analyze:
{{#each devices}}
ID: {{{name}}}
Specs:
{{#each specifications}}
- {{{@key}}}: {{{this}}}
{{/each}}
{{/each}}

Task:
1. Provide a one-sentence "Technical Verdict".
2. For each device, identify its "Killer Feature" and its "Technical Bottleneck" based on the specs.
3. Provide a final recommendation on use-case mapping.
Keep it punchy and data-driven. Avoid marketing adjectives.`,
});

export async function generateComparisonSummary(
  input: GenerateComparisonSummaryInput
): Promise<GenerateComparisonSummaryOutput> {
  const { output } = await prompt({ devices: input });
  if (!output) {
    throw new Error('AI failed to generate technical analysis.');
  }
  return output;
}
