"use client";

import ChatScreen from "@/app/components/chat/ChatScreen";
import Image from "next/image";
import {
  Clock3,
  Ellipsis,
  LayoutDashboard,
  Library,
  Menu,
  MessageCirclePlus,
  Search,
  Sparkles,
  SquarePen,
  UserRound,
  X,
} from "lucide-react";
import { useState } from "react";

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
          <Image src="/logo.png" alt="Sabai AI logo" width={32} height={32} priority />
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-white">Sabai AI</h1>
          <p className="text-xs text-white/55">Smart Daily Helper for Cambodia</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        <button
          type="button"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </button>
        <button
          type="button"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-orange-400/35 via-fuchsia-500/25 to-violet-600/35 px-3 py-2.5 text-sm font-medium text-white ring-1 ring-white/20"
        >
          <Sparkles size={18} className="text-amber-200" />
          AI Assistant
        </button>
        <button
          type="button"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <MessageCirclePlus size={18} />
          Quick Chat
        </button>
        <button
          type="button"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <Search size={18} />
          Search Chats
        </button>
        <button
          type="button"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <Library size={18} />
          Library
        </button>
        <button
          type="button"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <UserRound size={18} />
          Profile
        </button>
      </nav>

      <div className="mt-8 border-t border-white/10 pt-6">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/40">
          Recent
        </p>
        <div className="space-y-1">
          {["Save money plan", "Food under $3", "Transport advice"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={onNavigate}
              className="flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
            >
              <Clock3 size={14} className="shrink-0 opacity-60" />
              {item}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export default function Home() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <main className="relative flex h-screen flex-col overflow-hidden bg-gradient-to-br from-[#1a0d2e] via-[#2d1b4e] to-[#1e1b4b] p-0">
      <div className="app-glow-orbs" aria-hidden />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur-xl lg:hidden">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="rounded-xl p-2 text-white/90 transition hover:bg-white/10"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">
            <Image src="/logo.png" alt="Sabai AI logo" width={24} height={24} />
            <span className="text-sm font-semibold text-white">Sabai AI</span>
          </div>
          <div className="flex items-center gap-0.5 text-white/80">
            <button type="button" className="rounded-xl p-2 hover:bg-white/10" aria-label="New chat">
              <SquarePen size={18} />
            </button>
            <button type="button" className="rounded-xl p-2 hover:bg-white/10" aria-label="More options">
              <Ellipsis size={18} />
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 w-full overflow-hidden">
          <aside className="relative z-10 hidden w-[280px] shrink-0 flex-col border-r border-white/10 bg-white/10 p-5 backdrop-blur-2xl lg:flex">
            <SidebarContent />
          </aside>

          <section className="relative z-10 flex min-h-0 min-w-0 flex-1 flex-col px-3 pb-2 pt-3 sm:px-5 sm:pb-2 sm:pt-5 lg:px-8 lg:pb-3 lg:pt-8">
            <ChatScreen />
          </section>
        </div>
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
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMobileSidebarOpen(false)}
          aria-label="Close sidebar backdrop"
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[82%] max-w-[300px] border-r border-white/15 bg-white/15 p-4 shadow-2xl backdrop-blur-2xl transition-transform duration-300 ease-out ${
            mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-4 flex items-center justify-end">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="rounded-xl p-2 text-white/80 hover:bg-white/10"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>
          <SidebarContent onNavigate={() => setMobileSidebarOpen(false)} />
        </aside>
      </div>
    </main>
  );
}
