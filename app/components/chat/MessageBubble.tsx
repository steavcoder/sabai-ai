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
        <div className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#ecebfb]">
          <Image
            src="/logo.png"
            alt="Sabai AI"
            width={20}
            height={20}
            style={{ width: "auto", height: "auto" }}
          />
        </div>
      )}

      <div
        className={`inline-flex max-w-[88%] rounded-2xl px-3 py-3 sm:max-w-[75%] sm:px-4 ${
          isUser ? "bg-[#7668d7] text-white" : "bg-[#f0effc] text-[#23233a]"
        }`}
      >
        <div className={`min-w-0 ${isUser ? "text-right" : ""}`}>
          <p className={`mb-1 text-xs font-semibold ${isUser ? "text-white/90" : "text-[#5d5d79]"}`}>
            {isUser ? "You" : "Sabai AI"}
          </p>
          <p className="whitespace-pre-wrap break-words text-sm leading-6 sm:text-[15px]">
            {message.content}
          </p>
        </div>
      </div>

      {isUser && (
        <div className="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#dad6fa] text-[#4f4694]">
          <User size={15} />
        </div>
      )}
    </div>
  );
}
