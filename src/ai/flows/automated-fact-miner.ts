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
  summary: z.string().describe('A summary of the information found on the web.'),
  sources: z
    .array(z.string())
    .describe('A list of the sources used to create the summary.'),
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
  Prioritize well-known, reputable news outlets. Always check most recent news articles first, up to and including articles from 2025.

  You will use the topic to search the web and extract relevant information.

  You will then create a summary of the information found on the web, citing the news sources you used.

  If you cannot find any real news sources for the given topic, state that clearly in the summary and leave the sources array empty.

  Topic: {{{topic}}}
  Summary:`,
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
