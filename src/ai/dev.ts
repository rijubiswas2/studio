import { config } from 'dotenv';
config();

import '@/ai/flows/generate-response-with-reasoning.ts';
import '@/ai/flows/generate-initial-prompt-ideas.ts';
import '@/ai/flows/summarize-chat-history.ts';