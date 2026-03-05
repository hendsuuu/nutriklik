"use client";

import { UtensilsCrossed, CalendarDays, ShoppingCart } from "lucide-react";
import { TabId } from "@/lib/types";

interface BottomNavProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  shoppingCount: number;
  onResetHome: () => void;
  onResetPlanner: () => void;
}

export default function BottomNav({
  activeTab,
  setActiveTab,
  shoppingCount,
  onResetHome,
  onResetPlanner,
}: BottomNavProps) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 flex justify-center z-50 pointer-events-none pb-8 sm:pb-10">
      <div className="w-full max-w-[320px] bg-white/95 backdrop-blur-2xl border border-slate-200/40 px-8 py-3.5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.12)] flex justify-between items-center pointer-events-auto ring-1 ring-black/5">
        <button
          onClick={() => {
            onResetHome();
            setActiveTab("home");
          }}
          className={`flex flex-col items-center justify-center transition-all ${
            activeTab === "home"
              ? "text-emerald-600 scale-110"
              : "text-slate-300 hover:text-slate-400"
          }`}>
          <UtensilsCrossed
            size={19}
            strokeWidth={activeTab === "home" ? 2.5 : 2}
          />
          <span className="text-[7px] font-semibold uppercase tracking-tighter mt-1">
            Discover
          </span>
        </button>

        <button
          onClick={() => {
            onResetPlanner();
            setActiveTab("planner");
          }}
          className={`flex flex-col items-center justify-center transition-all ${
            activeTab === "planner"
              ? "text-emerald-600 scale-110"
              : "text-slate-300 hover:text-slate-400"
          }`}>
          <CalendarDays
            size={19}
            strokeWidth={activeTab === "planner" ? 2.5 : 2}
          />
          <span className="text-[7px] font-semibold uppercase tracking-tighter mt-1">
            Planner
          </span>
        </button>

        <button
          onClick={() => setActiveTab("shopping")}
          className={`flex flex-col items-center justify-center transition-all ${
            activeTab === "shopping"
              ? "text-emerald-600 scale-110"
              : "text-slate-300 hover:text-slate-400"
          }`}>
          <div className="relative">
            <ShoppingCart
              size={19}
              strokeWidth={activeTab === "shopping" ? 2.5 : 2}
            />
            {shoppingCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-orange-500 text-white text-[6px] font-bold rounded-full flex items-center justify-center border-[1.5px] border-white shadow-lg animate-pulse">
                !
              </span>
            )}
          </div>
          <span className="text-[7px] font-semibold uppercase tracking-tighter mt-1">
            Basket
          </span>
        </button>
      </div>
    </nav>
  );
}
