'use server';

/**
 * @fileOverview Generates initial prompt ideas for new users to quickly understand the chatbot's capabilities.
 *
 * - generateInitialPromptIdeas - A function that generates initial prompt ideas.
 * - InitialPromptIdeasOutput - The return type for the generateInitialPromptIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InitialPromptIdeasOutputSchema = z.object({
  ideas: z.array(z.string()).describe('A list of initial prompt ideas.'),
});

export type InitialPromptIdeasOutput = z.infer<typeof InitialPromptIdeasOutputSchema>;

export async function generateInitialPromptIdeas(): Promise<InitialPromptIdeasOutput> {
  return generateInitialPromptIdeasFlow();
}

const prompt = ai.definePrompt({
  name: 'initialPromptIdeasPrompt',
  output: {schema: InitialPromptIdeasOutputSchema},
  prompt: `You are a helpful AI assistant that suggests initial prompt ideas for a new user to start a conversation with an AI chatbot.

  The prompt ideas should showcase the chatbot's capabilities, such as text generation, question answering, creative content creation, and reasoning.
  Provide a diverse range of prompt ideas to help the user quickly understand what the chatbot can do.
  The prompt ideas should be clear, concise, and engaging.
  Return the prompt ideas as a JSON array of strings.

  Example:
  {
    "ideas": [
      "Write a short story about a cat who goes on an adventure.",
      "Answer the question: What is the capital of France?",
      "Compose a poem about the beauty of nature.",
      "Summarize the plot of the movie Inception.",
      "Give me some tips for improving my writing skills."
    ]
  }

  Now generate 5 initial prompt ideas in the same JSON format:
  `,
});

const generateInitialPromptIdeasFlow = ai.defineFlow(
  {
    name: 'generateInitialPromptIdeasFlow',
    outputSchema: InitialPromptIdeasOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
