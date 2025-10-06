"use client";

import { cn } from "@/lib/utils";
import type { Message } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Bot, Loader } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import React from 'react';

interface ChatMessageProps {
  message: Message;
}

// Simple markdown-like link parser
const LinkRenderer = ({ text }: { text: string }) => {
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts = text.split(linkRegex);
  
    return (
      <p className="whitespace-pre-wrap">
        {parts.map((part, i) => {
          if (i % 3 === 1) { // This is the link text
            const href = parts[i + 1];
            return <a key={i} href={href} className="text-primary underline hover:opacity-80" target="_blank" rel="noopener noreferrer">{part}</a>;
          }
          if (i % 3 === 2) { // This is the link URL, so we skip it
            return null;
          }
          return part; // This is the normal text
        })}
      </p>
    );
};


export function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.role === 'assistant' || message.role === 'loading';
  
  if (message.role === 'loading') {
    return (
        <div className={cn("flex items-start gap-4 animate-fade-in")}>
            <Avatar className="size-8 border bg-primary/20 text-primary">
              <AvatarFallback>
                <Bot size={18} />
              </AvatarFallback>
            </Avatar>
            <div className="flex items-center gap-2 pt-1 text-muted-foreground">
                <Loader className="animate-spin size-4" />
                <span>Thinking...</span>
            </div>
        </div>
    )
  }

  return (
    <div className={cn(
        "flex items-start gap-4 animate-fade-in",
        !isAssistant && "flex-row-reverse"
    )}>
      <Avatar className={cn(
        "size-8 border",
        isAssistant ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
        )}>
        <AvatarFallback>
          {isAssistant ? <Bot size={18} /> : <User size={18} />}
        </AvatarFallback>
      </Avatar>
      <div className={cn(
        "flex-1 space-y-2 rounded-lg px-4 py-3",
        isAssistant ? "bg-card" : "bg-primary text-primary-foreground"
      )}>
        <LinkRenderer text={message.content} />
        {isAssistant && message.reasoning && (
          <Accordion type="single" collapsible className="!mt-4">
            <AccordionItem value="reasoning" className="border-border/50">
              <AccordionTrigger className="text-xs text-muted-foreground hover:no-underline py-2">
                View Reasoning
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground pt-2">
                {message.reasoning}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </div>
    </div>
  );
}
