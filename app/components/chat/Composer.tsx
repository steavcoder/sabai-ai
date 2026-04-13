"use client";

import { ArrowUp, Mic, Paperclip } from "lucide-react";
import { useState } from "react";
import { QUICK_ACTIONS } from "@/lib/quick-actions";

type Props = {
  loading: boolean;
  onSend: (message: string) => Promise<void>;
  onQuickAction: (prompt: string) => void;
};

export default function Composer({ loading, onSend, onQuickAction }: Props) {
  const [message, setMessage] = useState("");

  const submit = async () => {
    const trimmed = message.trim();
    if (!trimmed || loading) return;
    setMessage("");
    await onSend(trimmed);
  };

  return (
    <div className="rounded-2xl border border-[#e3e3f4] bg-white p-3">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask anything... / សួរអ្វីក៏បាន..."
        className="min-h-16 w-full resize-none bg-transparent p-2 text-base text-[#1f1f33] placeholder:text-[#8f8fa7] outline-none"
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            void submit();
          }
        }}
      />
      <div className="mb-2 mt-1 flex gap-1.5 overflow-x-auto pb-1">
        {QUICK_ACTIONS.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onQuickAction(item.prompt)}
            disabled={loading}
            className="shrink-0 rounded-full border border-[#dddcef] bg-[#f8f8fd] px-2.5 py-1 text-[11px] text-[#5c5c79] transition hover:bg-[#efeff8] disabled:opacity-60"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e2f0] bg-[#f8f8fd] text-[#656584]"
          >
            <Paperclip size={16} />
          </button>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2e2f0] bg-[#f8f8fd] text-[#656584]"
          >
            <Mic size={16} />
          </button>
        </div>
        <button
          type="button"
          onClick={() => void submit()}
          disabled={loading || !message.trim()}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7668d7] text-white shadow-[0_10px_20px_rgba(118,104,215,0.35)] transition hover:brightness-105 disabled:opacity-60"
        >
          <ArrowUp size={18} strokeWidth={2.7} />
        </button>
      </div>
    </div>
  );
}
