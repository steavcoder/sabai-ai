"use client";

import {
  ArrowUp,
  Bus,
  ImageIcon,
  Lightbulb,
  Mic,
  Paperclip,
  PiggyBank,
  Sparkles,
  Utensils,
} from "lucide-react";
import { useState } from "react";
import { QUICK_ACTIONS } from "@/lib/quick-actions";

const ACTION_ICONS = [PiggyBank, Utensils, Bus, Lightbulb] as const;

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
    <div className="mx-auto w-full max-w-2xl px-0 sm:max-w-3xl lg:max-w-4xl">
      <div className="rounded-[28px] border border-white/25 bg-white/10 px-3 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.2)] backdrop-blur-xl ring-1 ring-white/10 sm:rounded-[32px] sm:px-4 sm:py-3">
        <div className="flex gap-2.5">
          <Sparkles
            size={16}
            className="mt-1.5 shrink-0 text-white/50"
            strokeWidth={1.75}
            aria-hidden
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your idea to begin..."
            className="max-h-24 min-h-[36px] w-full flex-1 resize-none bg-transparent py-1.5 text-[13px] leading-snug text-white/95 placeholder:text-white/40 outline-none sm:text-sm"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void submit();
              }
            }}
          />
        </div>

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 sm:mt-2 sm:gap-2">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
            {QUICK_ACTIONS.map((item, i) => {
              const Icon = ACTION_ICONS[i] ?? ImageIcon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onQuickAction(item.prompt)}
                  disabled={loading}
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[10px] font-medium text-white/85 backdrop-blur-sm transition hover:bg-white/18 hover:text-white disabled:opacity-45 sm:px-2.5 sm:text-[11px]"
                >
                  <Icon size={12} className="shrink-0 opacity-80" strokeWidth={2} />
                  <span className="max-w-[7.5rem] truncate sm:max-w-none">{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/70 backdrop-blur-sm transition hover:bg-white/15 hover:text-white"
            aria-label="Attach"
          >
            <Paperclip size={15} strokeWidth={2} />
          </button>

          <div className="ml-auto flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/70 backdrop-blur-sm transition hover:bg-white/15 hover:text-white"
              aria-label="Voice"
            >
              <Mic size={15} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => void submit()}
              disabled={loading || !message.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-amber-300 to-white text-orange-950 shadow-md transition hover:brightness-105 disabled:opacity-40 disabled:grayscale"
              aria-label="Send"
            >
              <ArrowUp size={17} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-1 pb-0.5 text-center text-[10px] text-white/35 sm:text-[11px]">
        Sabai AI can make mistakes. Check important info.
      </p>
    </div>
  );
}
