"use client";

import * as React from 'react';
import { nanoid } from 'nanoid';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Chat } from '@/lib/types';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { ChatHistory } from '@/components/chat/chat-history';
import { ChatComponent } from '@/components/chat/chat';

export default function ChatPage() {
  const [chats, setChats] = useLocalStorage<Chat[]>('chats', []);
  const [activeChatId, setActiveChatId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!activeChatId && chats.length > 0) {
      setActiveChatId(chats[chats.length - 1].id);
    } else if (chats.length === 0) {
      setActiveChatId(null);
    }
  }, [chats, activeChatId]);

  const createNewChat = () => {
    const newChat: Chat = {
      id: nanoid(),
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
    };
    const updatedChats = [...chats, newChat];
    setChats(updatedChats);
    setActiveChatId(newChat.id);
  };

  const deleteChat = (chatId: string) => {
    const updatedChats = chats.filter((chat) => chat.id !== chatId);
    setChats(updatedChats);
    if (activeChatId === chatId) {
      setActiveChatId(updatedChats.length > 0 ? updatedChats[updatedChats.length - 1].id : null);
    }
  };

  const clearChats = () => {
    setChats([]);
    setActiveChatId(null);
  }

  const activeChat = React.useMemo(() => {
    return chats.find((chat) => chat.id === activeChatId);
  }, [chats, activeChatId]);

  const updateChat = (chatId: string, updatedMessages: Chat['messages'], newTitle?: string) => {
    setChats(prevChats => {
      return prevChats.map(chat => {
        if (chat.id === chatId) {
          return {
            ...chat,
            title: newTitle || chat.title,
            messages: updatedMessages,
          };
        }
        return chat;
      });
    });
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <ChatHistory
          chats={chats}
          activeChatId={activeChatId}
          setActiveChatId={setActiveChatId}
          createNewChat={createNewChat}
          deleteChat={deleteChat}
          clearChats={clearChats}
        />
      </Sidebar>
      <SidebarInset>
        <ChatComponent 
          chat={activeChat} 
          updateChat={updateChat} 
        />
      </SidebarInset>
    </SidebarProvider>
  );
}
