"use client";

import * as React from 'react';
import { cn } from '@/lib/utils';
import type { Chat } from '@/lib/types';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuAction,
  sidebarMenuButtonVariants,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { FilePlus2, MessageSquare, Trash2, Instagram } from 'lucide-react';
import { Logo } from '@/components/logo';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface ChatHistoryProps {
  chats: Chat[];
  activeChatId: string | null;
  setActiveChatId: (id: string) => void;
  createNewChat: () => void;
  deleteChat: (id: string) => void;
  clearChats: () => void;
}

export function ChatHistory({
  chats,
  activeChatId,
  setActiveChatId,
  createNewChat,
  deleteChat,
  clearChats,
}: ChatHistoryProps) {

  const sortedChats = React.useMemo(() => {
    return [...chats].sort((a, b) => b.createdAt - a.createdAt);
  }, [chats]);

  return (
    <>
      <SidebarHeader>
        <div className="flex justify-between items-center p-2">
            <Logo />
            <Button variant="ghost" size="icon" className="size-8" onClick={createNewChat}>
                <FilePlus2 size={18} />
                <span className="sr-only">New Chat</span>
            </Button>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {sortedChats.map((chat) => (
            <SidebarMenuItem key={chat.id}>
              <SidebarMenuButton
                onClick={() => setActiveChatId(chat.id)}
                isActive={activeChatId === chat.id}
                tooltip={{ children: chat.title, side: "right", align: "start" }}
              >
                <MessageSquare />
                <span>{chat.title}</span>
              </SidebarMenuButton>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <SidebarMenuAction showOnHover>
                    <Trash2 />
                  </SidebarMenuAction>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete this chat.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteChat(chat.id)}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        {chats.length > 0 && (
            <div className='p-2'>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline" className="w-full">
                        <Trash2 className="mr-2" />
                        Clear history
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete all your chats.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={clearChats}>Continue</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
        )}
        <SidebarMenu>
          <SidebarMenuItem>
            <a
              href="https://www.instagram.com/riju_editx"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(sidebarMenuButtonVariants({ variant: 'default' }), 'text-sm')}
            >
              <Instagram className="size-4" />
              <span>About Creator</span>
            </a>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
