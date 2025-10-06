'use server';

import { generateInitialPromptIdeas } from '@/ai/flows/generate-initial-prompt-ideas';
import { generateResponseWithReasoning } from '@/ai/flows/generate-response-with-reasoning';
import { summarizeChatHistory } from '@/ai/flows/summarize-chat-history';
import type { Message } from '@/lib/types';

export async function getAiResponse(query: string, chatHistory: Message[]) {
  const ownerKeywords = ['owner', 'creator', 'who made you', 'developer', 'created you', 'riju'];
  const lowerCaseQuery = query.toLowerCase();

  if (ownerKeywords.some(keyword => lowerCaseQuery.includes(keyword))) {
    return {
      response: "I was created by a developer who you can find on Instagram. Here is the link to their profile: [Riju Editx](https://www.instagram.com/riju_editx).",
      reasoning: "The user's query contained keywords related to my origin. I am programmed to provide a specific link to my creator's profile in response to such inquiries."
    };
  }

  const historyPrompt = chatHistory.length > 0 ? `\n\nHere is the conversation history for context:\n${chatHistory.map(m => `${m.role}: ${m.content}`).join('\n')}` : '';
  const fullQuery = `${query}${historyPrompt}`;
  
  return await generateResponseWithReasoning({ query: fullQuery });
}

export async function getChatTitle(chatHistory: Message[]) {
  if (chatHistory.length < 2) return "New Chat";
  const historyText = chatHistory.map(m => `${m.role}: ${m.content}`).join('\n');
  try {
    const { summary } = await summarizeChatHistory({ chatHistory: historyText });
    return summary.split(/[\n.?!]/)[0] || "Chat Summary";
  } catch (error) {
    console.error("Failed to generate chat title:", error);
    // Fallback to using the first user message
    const firstUserMessage = chatHistory.find(m => m.role === 'user')?.content;
    if (firstUserMessage) {
      return firstUserMessage.length > 30 ? firstUserMessage.substring(0, 27) + '...' : firstUserMessage;
    }
    return "Chat Summary";
  }
}

export async function getInitialPrompts() {
    try {
        const { ideas } = await generateInitialPromptIdeas();
        return ideas;
    } catch(error) {
        console.error("Failed to get initial prompts:", error);
        return [
            "Explain quantum computing in simple terms",
            "Got any creative ideas for a 10 year old’s birthday?",
            "How do I make an HTTP request in Javascript?",
            "Write a short story about a robot who discovers music"
        ];
    }
}
