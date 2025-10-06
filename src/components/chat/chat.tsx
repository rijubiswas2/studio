"use client";

import * as React from 'react';
import { nanoid } from 'nanoid';
import { useToast } from '@/hooks/use-toast';
import type { Chat, Message } from '@/lib/types';
import { getAiResponse, getChatTitle } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, CornerDownLeft } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from './chat-message';
import { InitialPrompts } from './initial-prompts';
import { useSidebar } from '../ui/sidebar';

interface ChatComponentProps {
  chat?: Chat;
  updateChat: (chatId: string, updatedMessages: Message[], newTitle?: string) => void;
}

export function ChatComponent({ chat, updateChat }: ChatComponentProps) {
  const { toast } = useToast();
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const { toggleSidebar } = useSidebar();
  const bottomRef = React.useRef<HTMLDivElement>(null);

  const sendMessage = async (messageContent: string) => {
    if (!chat || !messageContent.trim()) return;

    setIsLoading(true);

    const userMessage: Message = {
      id: nanoid(),
      role: 'user',
      content: messageContent,
    };
    
    const loadingMessage: Message = {
      id: nanoid(),
      role: 'loading',
      content: 'Thinking...'
    };
    
    const messagesWithUser = [...chat.messages, userMessage];
    updateChat(chat.id, [...messagesWithUser, loadingMessage]);

    try {
      const aiResult = await getAiResponse(messageContent, chat.messages);

      const assistantMessage: Message = {
        id: nanoid(),
        role: 'assistant',
        content: aiResult.response,
        reasoning: aiResult.reasoning,
      };
      
      const finalMessages = [...messagesWithUser, assistantMessage];
      
      let newTitle;
      if (chat.messages.length < 2) { // Only generate title for the first exchange
        newTitle = await getChatTitle(finalMessages);
      }
      
      updateChat(chat.id, finalMessages, newTitle);

    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to get a response from the AI.',
      });
      // remove loading message on error
      updateChat(chat.id, messagesWithUser);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(input);
    setInput('');
  };

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages]);

  return (
    <div className="flex flex-col h-full">
        <div className="md:hidden flex items-center p-2 border-b">
            <Button variant="ghost" size="icon" className="mr-2" onClick={toggleSidebar}>
                <CornerDownLeft />
            </Button>
            <h2 className="text-lg font-semibold truncate">{chat?.title || 'Delta-X'}</h2>
        </div>
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6">
          {chat && chat.messages.length > 0 ? (
            <div className="space-y-6">
              {chat.messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
            </div>
          ) : (
            <InitialPrompts onPromptClick={sendMessage} />
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>
      <div className="p-4 md:p-6 bg-background/75 backdrop-blur-sm border-t">
        <form onSubmit={handleSubmit} className="relative">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Delta-X anything..."
            className="pr-16 min-h-[48px] resize-none"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as any);
              }
            }}
            disabled={isLoading || !chat}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute top-1/2 right-3 -translate-y-1/2"
            disabled={isLoading || !input.trim() || !chat}
          >
            <Send size={18} />
          </Button>
        </form>
      </div>
    </div>
  );
}
