"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Composer from "@/app/components/chat/Composer";
import MessageBubble from "@/app/components/chat/MessageBubble";
import type { ChatMessage, ChatResponse } from "@/types/chat";
import Image from "next/image";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-message",
    role: "assistant",
    content: "សួស្តី! ខ្ញុំគឺ Sabai AI។\nHello! I am Sabai AI. How can I help today?",
    createdAt: "initial",
  },
];

function makeMessage(role: ChatMessage["role"], content: string): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    createdAt: new Date().toISOString(),
  };
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const historyPayload = useMemo(
    () => messages.map(({ role, content }) => ({ role, content })),
    [messages]
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const userMessage = makeMessage("user", text);
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: historyPayload }),
      });

      const data = (await response.json()) as ChatResponse;
      const fallback =
        "សូមអភ័យទោស ខ្ញុំមិនអាចឆ្លើយតបបានទេ។\nSorry, I could not respond right now.";

      setMessages((prev) => [
        ...prev,
        makeMessage("assistant", data.reply?.trim() || fallback),
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        makeMessage(
          "assistant",
          "Ollama is not reachable. Please run `ollama serve` locally and try again."
        ),
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex min-h-0 flex-1 w-full flex-col rounded-2xl border border-[#e7e7f5] bg-white p-3 shadow-sm sm:p-4">
      <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain rounded-2xl border border-[#ececf7] bg-[#fafafe] p-3 sm:p-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {loading && (
          <div className="flex w-full items-end gap-2 justify-start">
            <div className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#ecebfb]">
              <Image src="/logo.png" alt="Sabai AI profile" width={20} height={20} />
            </div>
            <div className="inline-flex rounded-2xl bg-[#f0effc] px-3 py-2.5">
              <div className="logo-cycle-spin flex h-8 w-8 items-center justify-center rounded-full bg-[#e3e0fb] shadow-[0_0_12px_rgba(118,104,215,0.35)]">
                <Image src="/logo.png" alt="Sabai AI loading" width={18} height={18} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-3">
        <Composer
          loading={loading}
          onSend={sendMessage}
          onQuickAction={(prompt) => void sendMessage(prompt)}
        />
      </div>
    </section>
  );
}
