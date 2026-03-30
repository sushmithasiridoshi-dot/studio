'use server';
/**
 * @fileOverview A Genkit flow for summarizing candidate manifestos into concise key points.
 *
 * - summarizeCandidateManifesto - A function that handles the manifesto summarization process.
 * - CandidateManifestoSummarizerInput - The input type for the summarizeCandidateManifesto function.
 * - CandidateManifestoSummarizerOutput - The return type for the summarizeCandidateManifesto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CandidateManifestoSummarizerInputSchema = z.object({
  manifesto: z.string().describe('The full text of the candidate\'s manifesto.'),
});
export type CandidateManifestoSummarizerInput = z.infer<typeof CandidateManifestoSummarizerInputSchema>;

const CandidateManifestoSummarizerOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the candidate\'s manifesto in key points.'),
});
export type CandidateManifestoSummarizerOutput = z.infer<typeof CandidateManifestoSummarizerOutputSchema>;

const prompt = ai.definePrompt({
  name: 'candidateManifestoSummarizerPrompt',
  input: {schema: CandidateManifestoSummarizerInputSchema},
  output: {schema: CandidateManifestoSummarizerOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing candidate manifestos.
Your goal is to extract the most important key points and present them concisely, helping a voter quickly understand the candidate's platform.

Here is the candidate's manifesto:

Manifesto: {{{manifesto}}}

Provide a summary of the manifesto in key points, focusing on the candidate's main proposals and objectives.`,
});

const candidateManifestoSummarizerFlow = ai.defineFlow(
  {
    name: 'candidateManifestoSummarizerFlow',
    inputSchema: CandidateManifestoSummarizerInputSchema,
    outputSchema: CandidateManifestoSummarizerOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function summarizeCandidateManifesto(input: CandidateManifestoSummarizerInput): Promise<CandidateManifestoSummarizerOutput> {
  return candidateManifestoSummarizerFlow(input);
}
