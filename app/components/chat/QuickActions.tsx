"use client";

import { QUICK_ACTIONS } from "@/lib/quick-actions";

type Props = {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
};

export default function QuickActions({ onSelect, disabled = false }: Props) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
      {QUICK_ACTIONS.map((item) => (
        <button
          key={item.label}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(item.prompt)}
          className="rounded-full border border-[#dddcef] bg-white px-3 py-2 text-left text-xs text-[#4a4a63] transition hover:bg-[#f4f3fc] disabled:opacity-60 sm:text-sm"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
