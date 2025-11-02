// This file is used to generate AI-powered caption suggestions for content to boost engagement.

'use server';

/**
 * @fileOverview AI-powered caption suggestions for content to boost engagement.
 *
 * - generateCaptionSuggestions - A function that generates caption suggestions.
 * - GenerateCaptionSuggestionsInput - The input type for the generateCaptionSuggestions function.
 * - GenerateCaptionSuggestionsOutput - The return type for the generateCaptionSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCaptionSuggestionsInputSchema = z.object({
  contentTopic: z.string().describe('The topic of the content for which to generate caption suggestions.'),
  targetAudience: z.string().describe('The target audience for the content.'),
  tone: z.string().describe('The desired tone of the caption (e.g., friendly, professional, humorous).'),
  keywords: z.string().describe('Keywords related to the content.'),
});

export type GenerateCaptionSuggestionsInput = z.infer<typeof GenerateCaptionSuggestionsInputSchema>;

const GenerateCaptionSuggestionsOutputSchema = z.object({
  captions: z.array(z.string()).describe('An array of caption suggestions.'),
});

export type GenerateCaptionSuggestionsOutput = z.infer<typeof GenerateCaptionSuggestionsOutputSchema>;

export async function generateCaptionSuggestions(input: GenerateCaptionSuggestionsInput): Promise<GenerateCaptionSuggestionsOutput> {
  return generateCaptionSuggestionsFlow(input);
}

const captionSuggestionsPrompt = ai.definePrompt({
  name: 'captionSuggestionsPrompt',
  input: {schema: GenerateCaptionSuggestionsInputSchema},
  output: {schema: GenerateCaptionSuggestionsOutputSchema},
  prompt: `You are an AI social media expert specializing in generating engaging captions.

  Given the content topic, target audience, desired tone, and keywords, generate five different caption suggestions that will maximize audience engagement.

  Content Topic: {{{contentTopic}}}
  Target Audience: {{{targetAudience}}}
  Tone: {{{tone}}}
  Keywords: {{{keywords}}}
  
  Captions:
  `,
});

const generateCaptionSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateCaptionSuggestionsFlow',
    inputSchema: GenerateCaptionSuggestionsInputSchema,
    outputSchema: GenerateCaptionSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await captionSuggestionsPrompt(input);
    return output!;
  }
);
