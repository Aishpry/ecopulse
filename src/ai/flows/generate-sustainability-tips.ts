'use server';
/**
 * @fileOverview An AI Green Guide for generating personalized sustainability tips.
 *
 * - generateSustainabilityTips - A function that generates three tailored sustainability tips.
 * - GenerateSustainabilityTipsInput - The input type for the generateSustainabilityTips function.
 * - GenerateSustainabilityTipsOutput - The return type for the generateSustainabilityTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSustainabilityTipsInputSchema = z.object({
  highestEmissionCategories: z
    .array(z.string())
    .describe(
      'A list of the user\u0027s highest carbon emission categories, e.g., \u0022Car travel\u0022, \u0022Meat consumption\u0022, \u0022Electricity usage\u0022.'
    ),
});
export type GenerateSustainabilityTipsInput = z.infer<
  typeof GenerateSustainabilityTipsInputSchema
>;

const GenerateSustainabilityTipsOutputSchema = z.object({
  tips: z
    .array(z.string().describe('A specific and actionable sustainability tip'))
    .max(3)
    .min(3)
    .describe('An array of exactly three personalized sustainability tips.'),
});
export type GenerateSustainabilityTipsOutput = z.infer<
  typeof GenerateSustainabilityTipsOutputSchema
>;

export async function generateSustainabilityTips(
  input: GenerateSustainabilityTipsInput
): Promise<GenerateSustainabilityTipsOutput> {
  return generateSustainabilityTipsFlow(input);
}

const generateSustainabilityTipsPrompt = ai.definePrompt({
  name: 'generateSustainabilityTipsPrompt',
  input: {schema: GenerateSustainabilityTipsInputSchema},
  output: {schema: GenerateSustainabilityTipsOutputSchema},
  prompt: `You are an AI Green Guide providing personalized sustainability tips. Your goal is to help the user reduce their carbon footprint by providing specific, actionable advice.

Based on the user's highest carbon emission activities, provide exactly three (3) distinct, specific, and actionable tips they can take to reduce their footprint. Focus on practical changes that can be implemented daily or weekly.

Here are the user's highest carbon emission activities:
{{{highestEmissionCategories}}}

For example, if the highest emission activity is 'Car travel', a tip could be 'Try carpooling with colleagues or friends at least twice a week instead of driving alone.'
If 'Meat consumption' is a high emission activity, a tip could be 'Incorporate at least two plant-based meals into your weekly diet to reduce your impact.'

Remember to provide exactly three tips.`,
});

const generateSustainabilityTipsFlow = ai.defineFlow(
  {
    name: 'generateSustainabilityTipsFlow',
    inputSchema: GenerateSustainabilityTipsInputSchema,
    outputSchema: GenerateSustainabilityTipsOutputSchema,
  },
  async input => {
    const {output} = await generateSustainabilityTipsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate sustainability tips.');
    }
    return output;
  }
);
