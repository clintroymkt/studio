// This is an AI-powered flow that scrapes the web on a topic to extract relevant information from multiple sources.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * @fileOverview An AI agent that scrapes the web on a topic to extract relevant information from multiple sources.
 *
 * - scrapeWebAndSummarize - A function that handles the web scraping and summarization process.
 * - ScrapeWebAndSummarizeInput - The input type for the scrapeWebAndSummarize function.
 * - ScrapeWebAndSummarizeOutput - The return type for the scrapeWebAndSummarize function.
 */

const ScrapeWebAndSummarizeInputSchema = z.object({
  topic: z.string().describe('The topic or keyword to search for on the web.'),
});
export type ScrapeWebAndSummarizeInput = z.infer<
  typeof ScrapeWebAndSummarizeInputSchema
>;

const ScrapeWebAndSummarizeOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the information found from the web sources.'
    ),
  sources: z
    .array(z.string().url())
    .describe(
      'A list of the direct URLs of the news articles used to create the summary.'
    ),
});
export type ScrapeWebAndSummarizeOutput = z.infer<
  typeof ScrapeWebAndSummarizeOutputSchema
>;

export async function scrapeWebAndSummarize(
  input: ScrapeWebAndSummarizeInput
): Promise<ScrapeWebAndSummarizeOutput> {
  return scrapeWebAndSummarizeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scrapeWebAndSummarizePrompt',
  input: {schema: ScrapeWebAndSummarizeInputSchema},
  output: {schema: ScrapeWebAndSummarizeOutputSchema},
  prompt: `You are an AI agent that scrapes the web on a topic to extract relevant information from multiple REAL NEWS sources.
  Prioritize well-known, reputable news outlets. Always check most recent news articles first.

  You will use the topic to search the web and extract relevant information.

  You will then create a summary of the information found on the web.
  It is crucial that you populate the 'sources' array with the exact URLs of the articles you used for the summary.

  If you cannot find any real news sources for the given topic, state that clearly in the summary and leave the sources array empty.

  Topic: {{{topic}}}`,
});

const scrapeWebAndSummarizeFlow = ai.defineFlow(
  {
    name: 'scrapeWebAndSummarizeFlow',
    inputSchema: ScrapeWebAndSummarizeInputSchema,
    outputSchema: ScrapeWebAndSummarizeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
