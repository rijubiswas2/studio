export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'loading';
  content: string;
  reasoning?: string;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}
