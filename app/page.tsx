"use client";

import ChatScreen from "@/app/components/chat/ChatScreen";
import Image from "next/image";
import {
  Clock3,
  Ellipsis,
  Library,
  Menu,
  MessageCirclePlus,
  Search,
  SquarePen,
  X,
} from "lucide-react";
import { useState } from "react";

function SidebarContent() {
  return (
    <>
      <div className="mb-6 hidden items-center gap-2 lg:flex">
        <Image src="/logo.png" alt="Sabai AI logo" width={44} height={44} priority />
        <div>
          <h1 className="text-3xl font-semibold text-[#2c2c40]">Sabai AI</h1>
          <p className="text-xs text-[#81819d]">Khmer + English local assistant</p>
        </div>
      </div>

      <button className="mb-3 flex items-center gap-2 rounded-xl bg-[#7668d7] px-3 py-2 text-sm font-medium text-white">
        <MessageCirclePlus size={16} />
        New Chat
      </button>
      <button className="mb-2 flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-[#32324a] hover:bg-[#efeff8]">
        <Search size={16} />
        Search Chats
      </button>
      <button className="mb-6 flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-[#32324a] hover:bg-[#efeff8]">
        <Library size={16} />
        Library
      </button>

      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#8f8faa]">
        Recent Chats
      </p>
      <div className="space-y-1">
        {["Save money plan", "Food under $3", "Transport advice"].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-[#50506b] hover:bg-[#efeff8]"
          >
            <Clock3 size={14} />
            {item}
          </div>
        ))}
      </div>
    </>
  );
}

export default function Home() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <main className="flex h-screen flex-col overflow-hidden bg-gradient-to-br from-[#7668d7] via-[#7a75db] to-[#968ae8] p-0">
      <div className="flex items-center justify-between border-b border-[#e6e6f4] bg-white px-3 py-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          className="rounded-lg p-2 text-[#2f2f47]"
          aria-label="Open sidebar"
        >
          <Menu size={18} />
        </button>
        <div className="flex items-center gap-2 rounded-full bg-[#f2f2fb] px-3 py-1.5">
          <Image src="/logo.png" alt="Sabai AI logo" width={26} height={26} />
          <span className="text-base font-semibold text-[#2c2c40]">Sabai AI</span>
        </div>
        <div className="flex items-center gap-1 text-[#535373]">
          <button type="button" className="rounded-lg p-2" aria-label="New chat">
            <SquarePen size={17} />
          </button>
          <button type="button" className="rounded-lg p-2" aria-label="More options">
            <Ellipsis size={17} />
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 w-full overflow-hidden bg-[#f8f8fd] shadow-[0_30px_100px_rgba(36,24,94,0.35)]">
        <aside className="hidden w-72 shrink-0 border-r border-[#e6e6f4] bg-white/70 p-5 lg:flex lg:flex-col">
          <SidebarContent />
        </aside>

        <section className="flex min-h-0 min-w-0 flex-1 flex-col p-3 sm:p-6">
          <ChatScreen />
        </section>
      </div>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          mobileSidebarOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          className="absolute inset-0 bg-black/25"
          onClick={() => setMobileSidebarOpen(false)}
          aria-label="Close sidebar backdrop"
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[78%] max-w-[320px] border-r border-[#e6e6f4] bg-[#f8f8fd] p-4 shadow-xl transition-transform duration-300 ease-out ${
            mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="Sabai AI logo" width={24} height={24} />
              <div>
                <span className="block font-semibold text-[#2c2c40]">Sabai AI</span>
                <span className="block text-[11px] text-[#81819d]">Khmer + English local assistant</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="rounded-lg p-1.5 text-[#606080]"
              aria-label="Close sidebar"
            >
              <X size={16} />
            </button>
          </div>
          <SidebarContent />
        </aside>
      </div>

      <div className="shrink-0 py-2 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
          Powered by Sabai AI - KHOEUN Sopheak
        </p>
      </div>
    </main>
  );
}