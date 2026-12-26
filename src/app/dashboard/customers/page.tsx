
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Users,
  Building2,
  Mail,
  Ticket,
  ArrowUpRight,
  Plus,
  X,
  Filter,
  UserRound,
} from "lucide-react";
import { mockTickets } from "@/lib/mock-tickets";

type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  totalTickets: number;
  openTickets: number;
  lastActivity: string;
  status: "active" | "inactive";
};

const initialCustomers: Customer[] = [
  {
    id: "CUS-001",
    name: "Olivia Martin",
    email: "olivia.martin@example.com",
    company: "Acme Corporation",
    totalTickets: 12,
    openTickets: 2,
    lastActivity: "Today",
    status: "active",
  },
  {
    id: "CUS-002",
    name: "James Wilson",
    email: "james.wilson@example.com",
    company: "TechFlow Inc.",
    totalTickets: 8,
    openTickets: 1,
    lastActivity: "Yesterday",
    status: "active",
  },
  {
    id: "CUS-003",
    name: "Sophia Chen",
    email: "sophia.chen@example.com",
    company: "Nova Solutions",
    totalTickets: 15,
    openTickets: 3,
    lastActivity: "2 days ago",
    status: "active",
  },
  {
    id: "CUS-004",
    name: "Noah Williams",
    email: "noah.williams@example.com",
    company: "Bright Labs",
    totalTickets: 5,
    openTickets: 0,
    lastActivity: "3 days ago",
    status: "active",
  },
  {
    id: "CUS-005",
    name: "Emma Davis",
    email: "emma.davis@example.com",
    company: "Pixel Studio",
    totalTickets: 10,
    openTickets: 1,
    lastActivity: "4 days ago",
    status: "active",
  },
  {
    id: "CUS-006",
    name: "Liam Brown",
    email: "liam.brown@example.com",
    company: "CloudNine",
    totalTickets: 4,
    openTickets: 0,
    lastActivity: "1 week ago",
    status: "inactive",
  },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
  });

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch = [
        customer.name,
        customer.email,
        customer.company,
        customer.id,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || customer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  const totalTickets = customers.reduce(
    (total, customer) => total + customer.totalTickets,
    0
  );

  const activeCustomers = customers.filter(
    (customer) => customer.status === "active"
  ).length;

  const totalOpenTickets = customers.reduce(
    (total, customer) => total + customer.openTickets,
    0
  );

  function handleCreateCustomer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newCustomer: Customer = {
      id: `CUS-${String(Date.now()).slice(-6)}`,
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim() || "Independent",
      totalTickets: 0,
      openTickets: 0,
      lastActivity: "Just now",
      status: "active",
    };

    setCustomers((previous) => [newCustomer, ...previous]);
    setForm({ name: "", email: "", company: "" });
    setShowModal(false);
  }

  return (
    <div className="space-y-7 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">Workspace / Customers</p>
          <h1 className="mt-2 text-2xl font-semibold text-white">
            Customers
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage customer relationships and support activity.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
        >
          <Plus size={17} />
          Add customer
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total customers",
            value: customers.length,
            icon: Users,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
          },
          {
            label: "Active customers",
            value: activeCustomers,
            icon: UserRound,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
          },
          {
            label: "Total tickets",
            value: totalTickets,
            icon: Ticket,
            color: "text-violet-400",
            bg: "bg-violet-500/10",
          },
          {
            label: "Open customer tickets",
            value: totalOpenTickets,
            icon: ArrowUpRight,
            color: "text-amber-400",
            bg: "bg-amber-500/10",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.07] bg-[#111827] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">{stat.label}</p>

                <div className={`rounded-xl p-2.5 ${stat.bg}`}>
                  <Icon size={18} className={stat.color} />
                </div>
              </div>

              <p className="mt-4 text-2xl font-semibold text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Customer list */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111827]">
        <div className="flex flex-col gap-4 border-b border-white/[0.07] p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-white">All customers</h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredCustomers.length} customers found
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
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search customers..."
                className="w-full rounded-xl border border-white/10 bg-[#0B1220] py-2.5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500/50 sm:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="w-full appearance-none rounded-xl border border-white/10 bg-[#0B1220] py-2.5 pl-9 pr-8 text-sm text-slate-300 outline-none focus:border-blue-500/50 sm:w-40"
              >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-white/[0.07] text-xs text-slate-500">
                <th className="px-5 py-4 font-medium">Customer</th>
                <th className="px-5 py-4 font-medium">Company</th>
                <th className="px-5 py-4 font-medium">Total tickets</th>
                <th className="px-5 py-4 font-medium">Open tickets</th>
                <th className="px-5 py-4 font-medium">Last activity</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => {
                const initials = customer.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2);

                return (
                  <tr
                    key={customer.id}
                    className="border-b border-white/[0.05] transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-xs font-semibold text-violet-400">
                          {initials}
                        </div>

                        <div>
                          <p className="text-sm font-medium text-slate-200">
                            {customer.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {customer.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Building2 size={15} className="text-slate-600" />
                        {customer.company}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-300">
                      {customer.totalTickets}
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm text-slate-300">
                        {customer.openTickets}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-400">
                      {customer.lastActivity}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs ${
                          customer.status === "active"
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : "border-slate-500/20 bg-slate-500/10 text-slate-400"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <Link
                        href={`/dashboard/customers/${customer.id}`}
                        className="inline-flex items-center gap-1 text-sm text-blue-400 transition hover:text-blue-300"
                      >
                        View
                        <ArrowUpRight size={14} />
                      </Link>
                    </td>
                  </tr>
                );
              })}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-14 text-center">
                    <Users
                      size={28}
                      className="mx-auto text-slate-600"
                    />

                    <p className="mt-3 text-sm font-medium text-slate-300">
                      No customers found
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add customer modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111827] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Add customer
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Create a new customer profile.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateCustomer} className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-xs text-slate-400">
                  Full name
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter customer name"
                  className="w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs text-slate-400">
                  Email address
                </label>

                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="customer@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs text-slate-400">
                  Company
                </label>

                <input
                  value={form.company}
                  onChange={(event) =>
                    setForm({ ...form, company: event.target.value })
                  }
                  placeholder="Company name (optional)"
                  className="w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-blue-500/50"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-500"
                >
                  Create customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
