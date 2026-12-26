
"use client";

import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  Plus,
} from "lucide-react";

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#252b38] bg-[#090b10]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-4">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-[#929bad] hover:bg-[#171c28] hover:text-white lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div>
          <p className="text-sm font-semibold text-white">
            Overview
          </p>
          <p className="mt-1 hidden text-[11px] text-[#929bad] sm:block">
            Welcome back. Here's what's happening today.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden h-10 w-[220px] items-center gap-2 rounded-lg border border-[#252b38] bg-[#11151f] px-3 md:flex">
          <Search size={16} className="text-[#778196]" />
          <input
            type="search"
            placeholder="Search anything..."
            aria-label="Search"
            className="w-full bg-transparent text-xs text-white outline-none placeholder:text-[#687387]"
          />
          <kbd className="rounded border border-[#303747] px-1.5 py-0.5 text-[10px] text-[#778196]">
            /
          </kbd>
        </div>

        <button
          aria-label="Create ticket"
          className="flex h-9 items-center gap-2 rounded-lg bg-[#8878f5] px-3 text-xs font-semibold text-white transition hover:bg-[#7665e5]"
        >
          <Plus size={15} />
          <span className="hidden sm:inline">New Ticket</span>
        </button>

        <button
          aria-label="Notifications"
          className="relative rounded-lg border border-[#252b38] p-2.5 text-[#929bad] transition hover:bg-[#171c28] hover:text-white"
        >
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#fb7185] ring-2 ring-[#090b10]" />
        </button>

        <div className="hidden h-8 w-px bg-[#252b38] sm:block" />

        <button className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#8878f5] to-[#38bdf8] text-xs font-bold text-white">
            ST
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold text-white">Admin</p>
            <p className="mt-0.5 text-[10px] text-[#929bad]">Owner</p>
          </div>
          <ChevronDown size={14} className="hidden text-[#929bad] sm:block" />
        </button>
      </div>
    </header>
  );
}
