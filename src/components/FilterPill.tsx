"use client";

import { LucideIcon } from "lucide-react";

interface FilterPillProps {
  icon: LucideIcon;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

export default function FilterPill({
  icon: Icon,
  label,
  value,
  options,
  onChange,
}: FilterPillProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-[8px] font-bold text-slate-400 uppercase tracking-widest ml-1">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500 pointer-events-none opacity-60">
          <Icon size={14} />
        </div>
        <select
          className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-9 pr-4 py-3 text-[11px] font-medium text-slate-700 outline-none focus:ring-1 focus:ring-emerald-500/20 appearance-none cursor-pointer transition-all"
          value={value}
          onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
