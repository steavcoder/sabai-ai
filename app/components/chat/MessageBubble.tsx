"use client";

import type { ChatMessage } from "@/types/chat";
import { User } from "lucide-react";
import Image from "next/image";

type Props = {
  message: ChatMessage;
};

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex w-full items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/15 ring-1 ring-white/25">
          <Image
            src="/logo.png"
            alt="Sabai AI"
            width={22}
            height={22}
            style={{ width: "auto", height: "auto" }}
          />
        </div>
      )}

      <div
        className={`max-w-[88%] rounded-2xl border px-3 py-3 sm:max-w-[75%] sm:px-4 ${
          isUser
            ? "border-orange-400/30 bg-gradient-to-br from-orange-500/35 via-fuchsia-600/25 to-violet-700/35 text-left text-white shadow-lg shadow-violet-900/20"
            : "inline-flex border-white/15 bg-white/10 text-white/95 backdrop-blur-md"
        }`}
      >
        <div
          className={`min-w-0 ${isUser ? "w-full text-left" : ""}`}
          dir={isUser ? "ltr" : undefined}
        >
          <p
            className={`mb-1 text-xs font-semibold ${isUser ? "text-white/90" : "text-white/55"}`}
          >
            {isUser ? "You" : "Sabai AI"}
          </p>
          <p className="whitespace-pre-wrap break-words text-left text-sm leading-6 text-white/95 sm:text-[15px]">
            {message.content}
          </p>
        </div>
      </div>

      {isUser && (
        <div className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white ring-1 ring-white/25">
          <User size={16} />
        </div>
      )}
    </div>
  );
}
