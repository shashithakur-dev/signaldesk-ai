
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock3,
  UserRound,
  Building2,
  Mail,
  CalendarDays,
  Sparkles,
  MessageSquare,
  Paperclip,
  Send,
  Tag,
  CheckCircle2,
} from "lucide-react";

import {
  statusLabels,
  priorityLabels,
  type Ticket,
  type TicketStatus,
  type TicketPriority,
} from "@/lib/mock-tickets";

const statusStyles: Record<TicketStatus, string> = {
  open: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  in_progress: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  resolved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

const priorityStyles: Record<TicketPriority, string> = {
  low: "text-slate-400",
  medium: "text-blue-400",
  high: "text-orange-400",
  urgent: "text-red-400",
};

const agents = [
  "Shashi Thakur",
  "Alex Morgan",
  "Unassigned",
];

interface TicketDetailsClientProps {
  initialTicket: Ticket;
}

export default function TicketDetailsClient({
  initialTicket,
}: TicketDetailsClientProps) {
  const [ticket, setTicket] = useState<Ticket>(initialTicket);
  const [reply, setReply] = useState("");
  const [copied, setCopied] = useState(false);

  function updateTicket<K extends keyof Ticket>(
    field: K,
    value: Ticket[K]
  ) {
    setTicket((previous) => ({
      ...previous,
      [field]: value,
      updatedAt: new Date().toISOString(),
    }));
  }

  function sendReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = reply.trim();

    if (!message) return;

    const newMessage: Ticket["messages"][number] = {
      id: Date.now(),
      sender: "Shashi Thakur",
      role: "agent",
      message,
      time: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setTicket((previous) => ({
      ...previous,
      messages: [...previous.messages, newMessage],
      updatedAt: new Date().toISOString(),
    }));

    setReply("");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(ticket.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const initials = ticket.customer
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="space-y-6 pb-10">
      <Link
        href="/dashboard/tickets"
        className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to tickets
      </Link>

      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div>
          <p className="text-sm text-slate-500">{ticket.id}</p>

          <h1 className="mt-2 text-2xl font-semibold text-white">
            {ticket.subject}
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Created on{" "}
            {new Date(ticket.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-3 py-1.5 text-xs ${
              statusStyles[ticket.status]
            }`}
          >
            {statusLabels[ticket.status]}
          </span>

          <span
            className={`rounded-xl border border-white/10 bg-[#111827] px-3 py-1.5 text-xs font-medium ${
              priorityStyles[ticket.priority]
            }`}
          >
            {priorityLabels[ticket.priority]} priority
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* Conversation */}
          <section className="rounded-2xl border border-white/[0.07] bg-[#111827]">
            <div className="flex items-center gap-2 border-b border-white/[0.07] p-5">
              <MessageSquare size={17} className="text-slate-400" />

              <h2 className="font-semibold text-white">Conversation</h2>

              <span className="ml-auto text-xs text-slate-500">
                {ticket.messages.length} messages
              </span>
            </div>

            <div className="space-y-5 p-5">
              {ticket.messages.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No conversation messages yet.
                </p>
              ) : (
                ticket.messages.map((message) => (
                  <div key={message.id} className="flex gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                        message.role === "agent"
                          ? "bg-blue-500/15 text-blue-400"
                          : "bg-violet-500/15 text-violet-400"
                      }`}
                    >
                      {message.sender
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium text-slate-200">
                          {message.sender}
                        </p>

                        <span className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[10px] text-slate-500">
                          {message.role === "agent"
                            ? "Support agent"
                            : "Customer"}
                        </span>

                        <span className="ml-auto text-xs text-slate-600">
                          {message.time}
                        </span>
                      </div>

                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-400">
                        {message.message}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Reply form */}
            <form
              onSubmit={sendReply}
              className="border-t border-white/[0.07] p-5"
            >
              <textarea
                rows={3}
                value={reply}
                onChange={(event) => setReply(event.target.value)}
                placeholder="Write a reply to the customer..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#0B1220] p-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500/50"
              />

              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs text-slate-600">
                  <Paperclip size={15} />
                  Attachments coming soon
                </span>

                <button
                  type="submit"
                  disabled={!reply.trim()}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send size={15} />
                  Send reply
                </button>
              </div>
            </form>
          </section>

          {/* AI insights */}
          <section className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/[0.08] to-violet-500/[0.04] p-5">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-blue-400" />

              <h2 className="font-semibold text-white">
                AI ticket insights
              </h2>

              <span className="ml-auto rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[10px] text-blue-400">
                Demo preview
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-500">
                  Detected category
                </p>

                <p className="mt-1 text-sm font-medium text-slate-200">
                  {ticket.category}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Customer sentiment
                </p>

                <p className="mt-1 text-sm font-medium capitalize text-slate-200">
                  {ticket.sentiment}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#0B1220]/70 p-4">
              <p className="text-xs font-medium text-slate-300">
                Suggested next step
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Review the customer's issue, verify the relevant account
                details and provide a clear resolution update.
              </p>
            </div>

            <p className="mt-3 text-xs text-slate-600">
              Live AI analysis will be connected in a later development step.
            </p>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          {/* Ticket properties */}
          <section className="rounded-2xl border border-white/[0.07] bg-[#111827] p-5">
            <h2 className="font-semibold text-white">
              Ticket properties
            </h2>

            <div className="mt-5 space-y-5">
              <div>
                <label className="text-xs text-slate-500">
                  Ticket status
                </label>

                <select
                  value={ticket.status}
                  onChange={(event) =>
                    updateTicket(
                      "status",
                      event.target.value as TicketStatus
                    )
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500/50"
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="pending">Pending</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-slate-500">
                  Priority
                </label>

                <select
                  value={ticket.priority}
                  onChange={(event) =>
                    updateTicket(
                      "priority",
                      event.target.value as TicketPriority
                    )
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500/50"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-slate-500">
                  Assigned to
                </label>

                <select
                  value={ticket.assignedTo}
                  onChange={(event) =>
                    updateTicket("assignedTo", event.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-blue-500/50"
                >
                  {agents.map((agent) => (
                    <option key={agent} value={agent}>
                      {agent}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-xs text-slate-500">Category</p>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                  <Tag size={16} className="text-slate-500" />
                  {ticket.category}
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500">Last updated</p>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                  <Clock3 size={16} className="text-slate-500" />

                  {new Date(ticket.updatedAt).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500">Created</p>

                <div className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                  <CalendarDays size={16} className="text-slate-500" />

                  {new Date(ticket.createdAt).toLocaleDateString("en-IN")}
                </div>
              </div>
            </div>
          </section>

          {/* Customer details */}
          <section className="rounded-2xl border border-white/[0.07] bg-[#111827] p-5">
            <h2 className="font-semibold text-white">
              Customer details
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/15 text-sm font-semibold text-violet-400">
                {initials}
              </div>

              <div>
                <p className="text-sm font-medium text-slate-200">
                  {ticket.customer}
                </p>

                <p className="text-xs text-slate-500">
                  Customer
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <button
                type="button"
                onClick={copyEmail}
                className="flex w-full items-start gap-2 text-left text-sm text-slate-400 transition hover:text-white"
              >
                <Mail size={15} className="mt-0.5 shrink-0 text-slate-500" />

                <span className="break-all">
                  {copied ? "Email copied!" : ticket.email}
                </span>

                {copied && (
                  <CheckCircle2
                    size={15}
                    className="ml-auto shrink-0 text-emerald-400"
                  />
                )}
              </button>

              <div className="flex items-start gap-2 text-sm text-slate-400">
                <Building2 size={15} className="mt-0.5 shrink-0 text-slate-500" />
                {ticket.company}
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
