
import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: ReactNode;
  positive?: boolean;
}

export default function StatsCard({
  title,
  value,
  change,
  description,
  icon,
  positive = true,
}: StatsCardProps) {
  return (
    <div className="surface surface-hover min-w-0 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[12px] font-medium text-[#929bad]">
            {title}
          </p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
            {value}
          </h3>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#51459c]/30 bg-[#29234d]/60 text-[#aa9cff]">
          {icon}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold ${
            positive
              ? "bg-[#12352d] text-[#34d399]"
              : "bg-[#39232c] text-[#fb7185]"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={12} />
          ) : (
            <ArrowDownRight size={12} />
          )}
          {change}
        </span>

        <span className="text-[10px] text-[#778196]">
          {description}
        </span>
      </div>
    </div>
  );
}
