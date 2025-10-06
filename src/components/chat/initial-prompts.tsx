"use client";

import * as React from 'react';
import { getInitialPrompts } from '@/app/actions';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Logo } from '../logo';
import { Send } from 'lucide-react';

interface InitialPromptsProps {
  onPromptClick: (prompt: string) => void;
}

export function InitialPrompts({ onPromptClick }: InitialPromptsProps) {
  const [prompts, setPrompts] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchPrompts = async () => {
      setIsLoading(true);
      const ideas = await getInitialPrompts();
      setPrompts(ideas);
      setIsLoading(false);
    };
    fetchPrompts();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full -mt-16">
        <div className="text-center mb-12">
            <Logo className="justify-center mb-4" />
            <h1 className="text-2xl md:text-4xl font-bold text-foreground">How can I help you today?</h1>
        </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">
        {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="p-4">
                    <Skeleton className="h-5 w-4/5" />
                    <Skeleton className="h-5 w-2/5 mt-2" />
                </Card>
            ))
        ) : (
          prompts.map((prompt, index) => (
            <Card
              key={index}
              className="p-4 cursor-pointer hover:bg-card/80 transition-colors group"
              onClick={() => onPromptClick(prompt)}
            >
              <CardContent className="p-0 flex justify-between items-start">
                <p className="font-medium">{prompt}</p>
                <Send className="size-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
