"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  SlidersHorizontal,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  X,
} from "lucide-react";
import {
  mockTickets,
  priorityLabels,
  statusLabels,
  type Ticket,
  type TicketPriority,
  type TicketStatus,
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

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    subject: "",
    customer: "",
    email: "",
    description: "",
    priority: "medium" as TicketPriority,
  });

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const query = search.toLowerCase();

      const matchesSearch =
        ticket.subject.toLowerCase().includes(query) ||
        ticket.customer.toLowerCase().includes(query) ||
        ticket.id.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" || ticket.status === statusFilter;

      const matchesPriority =
        priorityFilter === "all" || ticket.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tickets, search, statusFilter, priorityFilter]);

  const stats = [
    {
      label: "Total tickets",
      value: tickets.length,
      icon: MessageSquare,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Open tickets",
      value: tickets.filter((t) => t.status === "open").length,
      icon: AlertCircle,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
    },
    {
      label: "In progress",
      value: tickets.filter((t) => t.status === "in_progress").length,
      icon: Clock3,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      label: "Resolved",
      value: tickets.filter((t) => t.status === "resolved").length,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  function createTicket(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newTicket: Ticket = {
      id: `TKT-2026-${String(Date.now()).slice(-3)}`,
      subject: form.subject,
      description: form.description,
      customer: form.customer,
      email: form.email,
      company: "New Customer",
      status: "open",
      priority: form.priority,
      category: "General",
      sentiment: "neutral",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      assignedTo: "Shashi Thakur",
      messages: [],
    };

    setTickets((current) => [newTicket, ...current]);
    setForm({
      subject: "",
      customer: "",
      email: "",
      description: "",
      priority: "medium",
    });
    setShowModal(false);
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-400">Support workspace / Tickets</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">
            Tickets
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage, prioritize and resolve customer requests.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
        >
          <Plus size={17} />
          Create ticket
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.07] bg-[#111827] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">{stat.label}</span>
                <span className={`rounded-lg p-2 ${stat.bg}`}>
                  <Icon size={17} className={stat.color} />
                </span>
              </div>
              <p className="mt-4 text-2xl font-semibold text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111827]">
        <div className="flex flex-col gap-4 border-b border-white/[0.07] p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-white">All tickets</h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredTickets.length} tickets found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tickets..."
                className="w-full rounded-xl border border-white/10 bg-[#0B1220] py-2.5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500/50 sm:w-56"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-slate-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-slate-300 outline-none"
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
                className="rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-slate-300 outline-none"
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
            <thead className="bg-white/[0.02] text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Ticket</th>
                <th className="px-5 py-4 font-medium">Customer</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Priority</th>
                <th className="px-5 py-4 font-medium">Assignee</th>
                <th className="px-5 py-4 font-medium">Updated</th>
                <th className="px-5 py-4"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.05]">
              {filteredTickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="transition hover:bg-white/[0.025]"
                >
                  <td className="px-5 py-4">
                    <Link
                      href={`/dashboard/tickets/${ticket.id}`}
                      className="group block"
                    >
                      <p className="text-sm font-medium text-slate-200 group-hover:text-blue-400">
                        {ticket.subject}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{ticket.id}</p>
                    </Link>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-300">{ticket.customer}</p>
                    <p className="mt-1 text-xs text-slate-500">{ticket.email}</p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full border px-2.5 py-1 text-xs ${statusStyles[ticket.status]}`}
                    >
                      {statusLabels[ticket.status]}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`text-sm font-medium ${priorityStyles[ticket.priority]}`}
                    >
                      {priorityLabels[ticket.priority]}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-400">
                    {ticket.assignedTo}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-400">
                    {new Date(ticket.updatedAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </td>

                  <td className="px-5 py-4">
                    <Link
                      href={`/dashboard/tickets/${ticket.id}`}
                      className="inline-flex rounded-lg p-2 text-slate-500 transition hover:bg-white/10 hover:text-white"
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-14 text-center">
                    <Search className="mx-auto text-slate-600" size={24} />
                    <p className="mt-3 text-sm text-slate-400">
                      No tickets found
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#111827] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.07] p-5">
              <div>
                <h2 className="font-semibold text-white">Create ticket</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Add a new customer support request.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={createTicket} className="space-y-4 p-5">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Subject
                </label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="Enter ticket subject"
                  className="w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-white outline-none focus:border-blue-500/50"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Customer name
                  </label>
                  <input
                    required
                    value={form.customer}
                    onChange={(e) =>
                      setForm({ ...form, customer: e.target.value })
                    }
                    placeholder="Customer name"
                    className="w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-white outline-none focus:border-blue-500/50"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="customer@email.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-white outline-none focus:border-blue-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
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
                  className="w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-white outline-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Description
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe the customer issue..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0B1220] px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500/50"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-500"
                >
                  Create ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}