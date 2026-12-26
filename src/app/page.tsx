
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  CircleDot,
  X,
  MessageSquare,
  ArrowRight,
  Inbox,
} from "lucide-react";

import {
  mockTickets,
  statusLabels,
  priorityLabels,
  type Ticket,
  type TicketPriority,
  type TicketStatus,
} from "@/lib/mock-tickets";

const statusStyles: Record<TicketStatus, string> = {
  open: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  in_progress: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  pending: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  resolved: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

const priorityStyles: Record<TicketPriority, string> = {
  low: "text-zinc-400",
  medium: "text-blue-400",
  high: "text-orange-400",
  urgent: "text-red-400",
};

const priorityDots: Record<TicketPriority, string> = {
  low: "bg-zinc-400",
  medium: "bg-blue-400",
  high: "bg-orange-400",
  urgent: "bg-red-400",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    subject: "",
    customerName: "",
    customerEmail: "",
    description: "",
    priority: "medium" as TicketPriority,
    category: "General Support",
  });

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const searchMatch = [
        ticket.id,
        ticket.subject,
        ticket.customer,
        ticket.email,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "all" || ticket.status === statusFilter;

      const priorityMatch =
        priorityFilter === "all" || ticket.priority === priorityFilter;

      return searchMatch && statusMatch && priorityMatch;
    });
  }, [tickets, search, statusFilter, priorityFilter]);

  const stats = [
    {
      label: "Total tickets",
      value: tickets.length,
      icon: MessageSquare,
      color: "text-white",
      iconBg: "bg-white/5",
    },
    {
      label: "Open",
      value: tickets.filter((t) => t.status === "open").length,
      icon: CircleDot,
      color: "text-blue-400",
      iconBg: "bg-blue-500/10",
    },
    {
      label: "In progress",
      value: tickets.filter((t) => t.status === "in_progress").length,
      icon: Clock3,
      color: "text-amber-400",
      iconBg: "bg-amber-500/10",
    },
    {
      label: "Resolved",
      value: tickets.filter((t) => t.status === "resolved").length,
      icon: CheckCircle2,
      color: "text-emerald-400",
      iconBg: "bg-emerald-500/10",
    },
  ];

  function createTicket(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const now = new Date().toISOString();

    const newTicket: Ticket = {
      id: crypto.randomUUID(),
      subject: form.subject,
      description: form.description,
      customer: form.customerName,
      email: form.customerEmail,
      company: "Independent Customer",
      priority: form.priority,
      status: "open",
      category: form.category,
      assignedTo: "Unassigned",
      createdAt: now,
      updatedAt: now,
      sentiment: "neutral",
      messages: [
        {
          id: 1,
          sender: form.customerName,
          role: "customer",
          message: form.description,
          time: new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ],
    };

    setTickets((previous) => [newTicket, ...previous]);
    setSearch("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setShowModal(false);

    setForm({
      subject: "",
      customerName: "",
      customerEmail: "",
      description: "",
      priority: "medium",
      category: "General Support",
    });
  }

  return (
    <div className="space-y-7 pb-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-zinc-300">Tickets</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Tickets
          </h1>

          <p className="mt-1 text-sm text-zinc-500">
            Manage, prioritize and resolve customer conversations.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          <Plus size={17} />
          Create ticket
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.07] bg-[#111318] p-4 sm:p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-500">{stat.label}</p>
                <div className={`rounded-lg p-2 ${stat.iconBg}`}>
                  <Icon size={17} className={stat.color} />
                </div>
              </div>

              <p className="mt-4 text-2xl font-semibold text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#111318]">
        <div className="flex flex-col gap-4 border-b border-white/[0.07] p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-white">All tickets</h2>
              <p className="mt-1 text-xs text-zinc-500">
                {filteredTickets.length} results found
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tickets..."
                  className="w-full rounded-lg border border-white/[0.08] bg-[#0c0e12] py-2.5 pl-9 pr-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-white/20 sm:w-60"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-white/[0.08] bg-[#0c0e12] px-3 py-2.5 text-sm text-zinc-300 outline-none focus:border-white/20"
              >
                <option value="all">All statuses</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="pending">Pending</option>
                <option value="resolved">Resolved</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="rounded-lg border border-white/[0.08] bg-[#0c0e12] px-3 py-2.5 text-sm text-zinc-300 outline-none focus:border-white/20"
              >
                <option value="all">All priorities</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.015]">
                {[
                  "Ticket",
                  "Customer",
                  "Priority",
                  "Status",
                  "Assignee",
                  "Created",
                  "",
                ].map((heading, index) => (
                  <th
                    key={`${heading}-${index}`}
                    className="px-5 py-3.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.05]">
              {filteredTickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="group transition hover:bg-white/[0.025]"
                >
                  <td className="px-5 py-4">
                    <Link
                      href={`/dashboard/tickets/${ticket.id}`}
                      className="block"
                    >
                      <p className="text-sm font-medium text-zinc-200 transition group-hover:text-white">
                        {ticket.subject}
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        {ticket.id}
                      </p>
                    </Link>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-zinc-300">
                      {ticket.customer}
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      {ticket.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div
                      className={`flex items-center gap-2 text-xs font-medium capitalize ${priorityStyles[ticket.priority]}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${priorityDots[ticket.priority]}`}
                      />

                      {priorityLabels[ticket.priority]}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-md border px-2.5 py-1 text-[11px] font-medium ${statusStyles[ticket.status]}`}
                    >
                      {statusLabels[ticket.status]}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-[10px] font-semibold text-zinc-300">
                        {ticket.assignedTo
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </div>

                      <span className="text-xs text-zinc-400">
                        {ticket.assignedTo}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-xs text-zinc-500">
                    {formatDate(ticket.createdAt)}
                  </td>

                  <td className="px-5 py-4">
                    <Link
                      href={`/dashboard/tickets/${ticket.id}`}
                      className="inline-flex rounded-lg p-2 text-zinc-500 transition hover:bg-white/10 hover:text-white"
                      aria-label={`View ${ticket.id}`}
                    >
                      <ArrowUpRight size={16} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredTickets.length === 0 && (
            <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="mb-3 rounded-xl bg-white/5 p-3">
                <Inbox size={22} className="text-zinc-500" />
              </div>

              <p className="font-medium text-zinc-300">No tickets found</p>

              <p className="mt-1 text-sm text-zinc-500">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-[#15171d] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.07] p-5">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Create new ticket
                </h2>

                <p className="mt-1 text-xs text-zinc-500">
                  Add a new customer support request.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-zinc-500 hover:bg-white/10 hover:text-white"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={createTicket} className="space-y-4 p-5">
              <div>
                <label className="mb-2 block text-xs font-medium text-zinc-400">
                  Subject
                </label>

                <input
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="What is the issue about?"
                  className="w-full rounded-lg border border-white/10 bg-[#0c0e12] px-3.5 py-3 text-sm text-white outline-none focus:border-white/30"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-medium text-zinc-400">
                    Customer name
                  </label>

                  <input
                    required
                    value={form.customerName}
                    onChange={(e) =>
                      setForm({ ...form, customerName: e.target.value })
                    }
                    placeholder="Customer name"
                    className="w-full rounded-lg border border-white/10 bg-[#0c0e12] px-3.5 py-3 text-sm text-white outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-zinc-400">
                    Customer email
                  </label>

                  <input
                    required
                    type="email"
                    value={form.customerEmail}
                    onChange={(e) =>
                      setForm({ ...form, customerEmail: e.target.value })
                    }
                    placeholder="name@example.com"
                    className="w-full rounded-lg border border-white/10 bg-[#0c0e12] px-3.5 py-3 text-sm text-white outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-medium text-zinc-400">
                    Priority
                  </label>

                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        priority: e.target.value as TicketPriority,
                      })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#0c0e12] px-3.5 py-3 text-sm text-white outline-none focus:border-white/30"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-zinc-400">
                    Category
                  </label>

                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#0c0e12] px-3.5 py-3 text-sm text-white outline-none focus:border-white/30"
                  >
                    <option>General Support</option>
                    <option>Technical Issue</option>
                    <option>Billing</option>
                    <option>Account Access</option>
                    <option>Feature Request</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-zinc-400">
                  Description
                </label>

                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe the customer's issue..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#0c0e12] px-3.5 py-3 text-sm text-white outline-none focus:border-white/30"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-white/[0.07] pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-zinc-300 transition hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
                >
                  Create ticket
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
