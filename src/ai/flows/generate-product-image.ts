
'use server';
/**
 * @fileOverview A Genkit flow for generating realistic product visualizations.
 *
 * - generateProductImage - A function that generates a realistic product image.
 * - GenerateProductImageInput - The input type.
 * - GenerateProductImageOutput - The return type (base64 data URI).
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateProductImageInputSchema = z.object({
  deviceName: z.string().describe('The name of the device to generate an image for.'),
  category: z.string().describe('The category of the device (Smartphone or Laptop).'),
});
export type GenerateProductImageInput = z.infer<typeof GenerateProductImageInputSchema>;

const GenerateProductImageOutputSchema = z.object({
  imageUrl: z.string().describe('A base64 data URI of the generated image.'),
});
export type GenerateProductImageOutput = z.infer<typeof GenerateProductImageOutputSchema>;

export async function generateProductImage(input: GenerateProductImageInput): Promise<GenerateProductImageOutput> {
  return generateProductImageFlow(input);
}

const generateProductImageFlow = ai.defineFlow(
  {
    name: 'generateProductImageFlow',
    inputSchema: GenerateProductImageInputSchema,
    outputSchema: GenerateProductImageOutputSchema,
  },
  async (input) => {
    const prompt = `Generate a highly realistic, professional studio product photograph of a ${input.deviceName} ${input.category}. 
    The device should be centered on a clean, minimalist neutral background with professional lighting and soft shadows. 
    High detail, 8k resolution, premium look.`;

    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: prompt,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image');
    }

    return { imageUrl: media.url };
  }
);
