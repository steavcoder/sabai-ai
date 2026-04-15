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

  const showHero = messages.length <= 1;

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
    <section className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col lg:max-w-6xl">
      {showHero && (
        <div className="mb-6 flex flex-col items-center text-center sm:mb-8">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 ring-1 ring-white/25 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-md sm:h-24 sm:w-24">
            <Image src="/logo.png" alt="Sabai AI" width={56} height={56} className="drop-shadow-lg" />
          </div>
          <h2 className="max-w-md text-2xl font-semibold leading-tight text-white sm:text-3xl">
            Sabai AI - Smart Daily Helper for Cambodia
          </h2>
          <p className="mt-2 max-w-sm text-sm text-white/55">
            Hey there! Need tips for Cambodia? Let's chat!
          </p>
        </div>
      )}

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="mx-auto w-full max-w-3xl flex-1 space-y-4 overflow-y-auto overscroll-contain p-3 sm:max-w-4xl sm:p-4">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {loading && (
            <div className="flex w-full items-end gap-2 justify-start">
              <div className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/15 ring-1 ring-white/20">
                <Image src="/logo.png" alt="Sabai AI profile" width={22} height={22} />
              </div>
              <div className="inline-flex rounded-2xl border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur-md">
                <div className="logo-cycle-spin flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/40 to-fuchsia-500/30 ring-1 ring-white/20 shadow-[0_0_20px_rgba(168,85,247,0.35)]">
                  <Image src="/logo.png" alt="Sabai AI loading" width={20} height={20} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="mt-1 w-full shrink-0 border-t border-white/10 pt-2 sm:mt-2 sm:pt-3">
          <Composer
            loading={loading}
            onSend={sendMessage}
            onQuickAction={(prompt) => void sendMessage(prompt)}
          />
        </div>
      </div>
    </section>
  );
}
