
"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Mon", created: 42, resolved: 32 },
  { day: "Tue", created: 55, resolved: 40 },
  { day: "Wed", created: 48, resolved: 44 },
  { day: "Thu", created: 68, resolved: 52 },
  { day: "Fri", created: 58, resolved: 49 },
  { day: "Sat", created: 38, resolved: 35 },
  { day: "Sun", created: 45, resolved: 41 },
];

export default function TicketChart() {
  return (
    <section className="surface min-w-0 p-5">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-white">Ticket activity</h2>
          <p className="mt-1 text-xs text-[#929bad]">
            Created vs resolved tickets
          </p>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="flex items-center gap-2 text-[#a99cff]">
            <span className="h-2 w-2 rounded-full bg-[#a99cff]" />
            Created
          </span>
          <span className="flex items-center gap-2 text-[#38bdf8]">
            <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
            Resolved
          </span>
        </div>
      </div>

      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="createdFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9b8cff" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#9b8cff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="resolvedFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#252b38" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#778196", fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#778196", fontSize: 11 }} width={30} />
            <Tooltip
              contentStyle={{
                background: "#171c28",
                border: "1px solid #303747",
                borderRadius: 10,
                color: "#fff",
                fontSize: 12,
              }}
            />
            <Area type="monotone" dataKey="created" stroke="#a99cff" strokeWidth={2} fill="url(#createdFill)" />
            <Area type="monotone" dataKey="resolved" stroke="#38bdf8" strokeWidth={2} fill="url(#resolvedFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
