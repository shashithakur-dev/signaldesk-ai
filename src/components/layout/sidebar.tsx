
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Ticket,
  Users,
  ChartColumn,
  Settings,
  Sparkles,
  Headphones,
  X,
} from "lucide-react";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { label: "Tickets", href: "/dashboard/tickets", icon: Ticket },
      { label: "Customers", href: "/dashboard/customers", icon: Users },
    ],
  },
  {
    title: "INSIGHTS",
    items: [
      { label: "Analytics", href: "/dashboard/analytics", icon: ChartColumn },
    ],
  },
  {
    title: "PREFERENCES",
    items: [
      { label: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[258px] flex-col border-r border-[#252b38] bg-[#0d1018] transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-[#252b38] px-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#9b8cff] to-[#6654df] shadow-lg shadow-violet-500/20">
              <Headphones size={19} className="text-white" />
            </div>
            <div>
              <p className="text-[16px] font-bold tracking-tight text-white">
                SignalDesk <span className="text-[#a99cff]">AI</span>
              </p>
              <p className="text-[10px] tracking-[1.5px] text-[#778196]">
                CUSTOMER OPERATIONS
              </p>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="text-[#929bad] hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-[#252b38] p-4">
          <button className="flex w-full items-center gap-3 rounded-xl border border-[#303747] bg-[#141925] p-3 text-left transition hover:border-[#6557c9]">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#29234d] text-[#b5aaff]">
              <Sparkles size={17} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">
                My Workspace
              </p>
              <p className="mt-1 text-[11px] text-[#929bad]">
                Free Plan
              </p>
            </div>
            <span className="text-xs text-[#929bad]">⌄</span>
          </button>
        </div>

        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-semibold tracking-[1.5px] text-[#687387]">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname.startsWith(item.href + "/"));

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition ${
                        active
                          ? "border border-[#51459c]/40 bg-[#29234d]/60 text-[#b7aaff]"
                          : "border border-transparent text-[#929bad] hover:bg-[#171c28] hover:text-white"
                      }`}
                    >
                      <Icon size={17} strokeWidth={1.8} />
                      <span>{item.label}</span>

                      {item.label === "Tickets" && (
                        <span className="ml-auto rounded-md bg-[#242b3a] px-2 py-0.5 text-[10px] text-[#b6c0d1]">
                          12
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-[#252b38] p-4">
          <div className="rounded-xl bg-gradient-to-br from-[#252044] to-[#171a29] p-4">
            <div className="mb-2 flex items-center gap-2 text-[#b5aaff]">
              <Sparkles size={15} />
              <span className="text-xs font-semibold">AI Assistant</span>
            </div>
            <p className="text-xs leading-5 text-[#aab2c2]">
              Let AI handle repetitive support tasks and focus on customers.
            </p>
            <Link
              href="/dashboard/tickets"
              className="mt-3 inline-flex text-xs font-semibold text-[#b5aaff] hover:text-white"
            >
              Explore tickets →
            </Link>
          </div>

          <p className="mt-4 text-center text-[10px] text-[#596477]">
            SignalDesk AI · Version 1.0
          </p>
        </div>
      </aside>
    </>
  );
}
