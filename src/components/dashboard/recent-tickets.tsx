
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";

const tickets = [
  { id: "TK-1042", subject: "Unable to access my account", customer: "Olivia Rhye", initials: "OR", color: "bg-violet-500/20 text-violet-300", priority: "High", status: "Open", time: "8 min ago" },
  { id: "TK-1041", subject: "Payment was charged twice", customer: "Phoenix Baker", initials: "PB", color: "bg-sky-500/20 text-sky-300", priority: "Urgent", status: "In progress", time: "24 min ago" },
  { id: "TK-1040", subject: "Need help updating subscription", customer: "Lana Steiner", initials: "LS", color: "bg-emerald-500/20 text-emerald-300", priority: "Medium", status: "Open", time: "42 min ago" },
  { id: "TK-1039", subject: "Feature request: export reports", customer: "Demi Wilkinson", initials: "DW", color: "bg-amber-500/20 text-amber-300", priority: "Low", status: "Resolved", time: "1 hour ago" },
];

const priorityStyles: Record<string, string> = {
  Urgent: "bg-rose-500/10 text-rose-300",
  High: "bg-orange-500/10 text-orange-300",
  Medium: "bg-amber-500/10 text-amber-300",
  Low: "bg-slate-500/10 text-slate-300",
};

const statusStyles: Record<string, string> = {
  Open: "text-sky-300",
  "In progress": "text-violet-300",
  Resolved: "text-emerald-300",
};

export default function RecentTickets() {
  return (
    <section className="surface min-w-0 overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#252b38] p-5">
        <div>
          <h2 className="text-sm font-semibold text-white">Recent tickets</h2>
          <p className="mt-1 text-xs text-[#929bad]">Latest customer conversations</p>
        </div>
        <Link href="/dashboard/tickets" className="flex items-center gap-1 text-xs font-medium text-[#a99cff] hover:text-white">
          View all <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="divide-y divide-[#252b38]">
        {tickets.map((ticket) => (
          <div key={ticket.id} className="flex flex-wrap items-center gap-3 px-5 py-4 transition hover:bg-white/[0.02] sm:flex-nowrap">
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${ticket.color}`}>
              {ticket.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-white">{ticket.subject}</p>
              <p className="mt-1 text-[11px] text-[#778196]">{ticket.customer} · {ticket.id}</p>
            </div>
            <span className={`rounded-md px-2 py-1 text-[10px] font-semibold ${priorityStyles[ticket.priority]}`}>
              {ticket.priority}
            </span>
            <span className={`hidden w-20 text-[11px] sm:block ${statusStyles[ticket.status]}`}>
              {ticket.status}
            </span>
            <span className="hidden items-center gap-1 text-[10px] text-[#778196] lg:flex">
              <Clock3 size={12} /> {ticket.time}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
