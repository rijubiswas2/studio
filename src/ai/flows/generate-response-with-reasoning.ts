// use server'

/**
 * @fileOverview Generates a response from the Delta-X chatbot with reasoning.
 *
 * - generateResponseWithReasoning - A function that generates a response with reasoning.
 * - GenerateResponseWithReasoningInput - The input type for the generateResponseWithReasoning function.
 * - GenerateResponseWithReasoningOutput - The return type for the generateResponseWithReasoning function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResponseWithReasoningInputSchema = z.object({
  query: z.string().describe('The user query.'),
});
export type GenerateResponseWithReasoningInput = z.infer<typeof GenerateResponseWithReasoningInputSchema>;

const GenerateResponseWithReasoningOutputSchema = z.object({
  response: z.string().describe('The response from the Delta-X chatbot.'),
  reasoning: z.string().describe('The reasoning behind the response.'),
});
export type GenerateResponseWithReasoningOutput = z.infer<typeof GenerateResponseWithReasoningOutputSchema>;

export async function generateResponseWithReasoning(input: GenerateResponseWithReasoningInput): Promise<GenerateResponseWithReasoningOutput> {
  return generateResponseWithReasoningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateResponseWithReasoningPrompt',
  input: {schema: GenerateResponseWithReasoningInputSchema},
  output: {schema: GenerateResponseWithReasoningOutputSchema},
  prompt: `You are the Delta-X chatbot, an AI assistant similar to Gemini and ChatGPT.

  A user has asked the following query: {{{query}}}

  Provide a detailed response to the query, and then explain your reasoning for arriving at that response.  The reasoning should explain the steps you took to understand the query, the information you considered, and how you formulated the response.

  Response: <response>
  Reasoning: <reasoning>`,
});

const generateResponseWithReasoningFlow = ai.defineFlow(
  {
    name: 'generateResponseWithReasoningFlow',
    inputSchema: GenerateResponseWithReasoningInputSchema,
    outputSchema: GenerateResponseWithReasoningOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
