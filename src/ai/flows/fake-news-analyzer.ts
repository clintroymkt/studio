'use server';

/**
 * @fileOverview A fake news analyzer AI agent.
 *
 * - analyzeContent - A function that handles the content analysis process.
 * - AnalyzeContentInput - The input type for the analyzeContent function.
 * - AnalyzeContentOutput - The return type for the analyzeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeContentInputSchema = z.object({
  content: z.string().describe('The content to analyze for fake news.'),
  topic: z.string().describe('The topic of the content.'),
});
export type AnalyzeContentInput = z.infer<typeof AnalyzeContentInputSchema>;

const AnalyzeContentOutputSchema = z.object({
  veracityAssessment: z
    .string()
    .describe(
      'An assessment of the veracity of the content, highlighting potential biases, inconsistencies, and unsubstantiated claims.'
    ),
  likelihoodOfFakeNews: z
    .number()
    .describe('A percentage (0-100) assessing the likelihood that the content is fake news.'),
});
export type AnalyzeContentOutput = z.infer<typeof AnalyzeContentOutputSchema>;

export async function analyzeContent(input: AnalyzeContentInput): Promise<AnalyzeContentOutput> {
  return analyzeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeContentPrompt',
  input: {schema: AnalyzeContentInputSchema},
  output: {schema: AnalyzeContentOutputSchema},
  prompt: `You are an expert fact-checker and investigative journalist.

You will analyze the provided content, which is a summary from various web sources (including sources up to 2025), related to the topic and assess its veracity.
Your analysis should be based *only* on the content provided.
Highlight any potential biases, inconsistencies, and unsubstantiated claims within the provided text.

Based on your analysis of the content, determine the likelihood that it represents fake news and provide it as a percentage from 0 to 100.

Topic: {{{topic}}}
Content: {{{content}}}

Veracity Assessment:
Likelihood of Fake News:`,
});

const analyzeContentFlow = ai.defineFlow(
  {
    name: 'analyzeContentFlow',
    inputSchema: AnalyzeContentInputSchema,
    outputSchema: AnalyzeContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
