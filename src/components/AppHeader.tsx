"use client";

import {
  MousePointer2,
  Utensils,
  CalendarDays,
  ShoppingCart,
} from "lucide-react";
import { TabId } from "@/lib/types";

interface AppHeaderProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  shoppingCount: number;
}

const TABS = [
  { id: "home" as TabId, label: "Discover", Icon: Utensils },
  { id: "planner" as TabId, label: "Planner", Icon: CalendarDays },
  { id: "shopping" as TabId, label: "Basket", Icon: ShoppingCart },
];

export default function AppHeader({
  activeTab,
  setActiveTab,
  shoppingCount,
}: AppHeaderProps) {
  return (
    <header className="px-6 pt-4 pb-4 flex items-center justify-between bg-white/95 backdrop-blur-xl sticky top-0 z-40 border-b border-slate-100 shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100 text-white transform rotate-2">
          <MousePointer2 size={18} fill="currentColor" />
        </div>
        <div>
          <div className="flex items-baseline gap-1">
            <h1 className="text-base font-semibold tracking-tighter text-slate-900 leading-none">
              NutriKlik
            </h1>
            <span className="text-[6px] font-bold bg-emerald-100 text-emerald-600 px-1 py-0.5 rounded uppercase tracking-tighter">
              AI
            </span>
          </div>
          <p className="text-[7px] font-medium text-slate-400 uppercase tracking-[0.15em]">
            by Jagoresep
          </p>
        </div>
      </div>

      {/* Desktop inline tab nav — hidden on mobile (bottom nav handles it) */}
      <nav className="hidden lg:flex items-center bg-slate-50 rounded-2xl p-1 gap-0.5 border border-slate-100">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-white text-emerald-600 shadow-sm shadow-slate-200"
                  : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
              }`}>
              <Icon size={15} />
              {label}
              {id === "shopping" && shoppingCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] bg-emerald-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {shoppingCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Right spacer on mobile */}
      <div className="w-9 h-9 lg:hidden" />
    </header>
  );
}
