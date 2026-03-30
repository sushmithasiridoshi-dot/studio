'use server';
/**
 * @fileOverview An AI agent for analyzing election data, voter patterns, and candidate manifestos.
 *
 * - analyzeElectionTrends - A function that handles the election trend analysis process.
 * - AdminElectionTrendAnalyzerInput - The input type for the analyzeElectionTrends function.
 * - AdminElectionTrendAnalyzerOutput - The return type for the analyzeElectionTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminElectionTrendAnalyzerInputSchema = z.object({
  electionId: z.string().describe('The ID of the election to analyze.'),
  candidateManifestos: z.array(
    z.object({
      candidateName: z.string().describe('The name of the candidate.'),
      manifesto: z.string().describe('The manifesto text of the candidate.'),
    })
  ).describe('A list of candidates and their manifestos.'),
  voterPatterns: z.string().describe('A summary or description of current voter demographics and patterns.'),
  realtimePollingData: z.string().describe('A summary of real-time polling data, including percentages and key shifts.'),
});
export type AdminElectionTrendAnalyzerInput = z.infer<typeof AdminElectionTrendAnalyzerInputSchema>;

const AdminElectionTrendAnalyzerOutputSchema = z.object({
  predictiveInsights: z.string().describe('AI-generated predictive insights on potential election outcomes and trends.'),
  summarizedTrends: z.string().describe('A summary of key trends observed from the provided data.'),
  riskFactors: z.array(z.string()).describe('Potential risks or issues identified by the AI that could impact the election.'),
  recommendations: z.array(z.string()).describe('Actionable recommendations for the administrator based on the insights and risks.'),
});
export type AdminElectionTrendAnalyzerOutput = z.infer<typeof AdminElectionTrendAnalyzerOutputSchema>;

export async function analyzeElectionTrends(input: AdminElectionTrendAnalyzerInput): Promise<AdminElectionTrendAnalyzerOutput> {
  return adminElectionTrendAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminElectionTrendAnalyzerPrompt',
  input: {schema: AdminElectionTrendAnalyzerInputSchema},
  output: {schema: AdminElectionTrendAnalyzerOutputSchema},
  prompt: `You are an expert election analyst. Your task is to analyze various election data points to provide comprehensive insights, trends, risks, and recommendations to election administrators.

Here is the data for Election ID: {{{electionId}}}

Candidate Manifestos:
{{#each candidateManifestos}}
  Candidate Name: {{{candidateName}}}
  Manifesto: {{{manifesto}}}

{{/each}}
Voter Patterns: {{{voterPatterns}}}
Real-time Polling Data: {{{realtimePollingData}}}

Based on this information, provide:
1. Predictive Insights: What are the likely outcomes, shifts, or significant events predicted for this election?
2. Summarized Trends: What are the key overarching trends visible in the voter patterns and polling data?
3. Risk Factors: Identify any potential risks, vulnerabilities, or areas of concern that the election administration should be aware of.
4. Recommendations: Provide actionable recommendations to the election administration to address trends, mitigate risks, or enhance the election process.`,
});

const adminElectionTrendAnalyzerFlow = ai.defineFlow(
  {
    name: 'adminElectionTrendAnalyzerFlow',
    inputSchema: AdminElectionTrendAnalyzerInputSchema,
    outputSchema: AdminElectionTrendAnalyzerOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
