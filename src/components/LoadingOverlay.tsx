"use client";

import { ChefHat, Sparkles } from "lucide-react";

interface LoadingOverlayProps {
  message?: string;
}

export default function LoadingOverlay({ message }: LoadingOverlayProps) {
  return (
    <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-md flex flex-col items-center justify-center animate-fade-in">
      <div className="relative mb-10">
        <div className="w-24 h-24 border-2 border-emerald-50 border-t-emerald-500 rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <ChefHat size={32} className="text-emerald-500 animate-pulse" />
        </div>
        <div className="absolute -top-4 -right-4">
          <Sparkles className="text-orange-300 animate-bounce" size={24} />
        </div>
      </div>
      <div className="text-center space-y-3 max-w-xs px-8">
        <p className="text-[10px] font-semibold text-emerald-600 tracking-[0.3em] uppercase">
          Kitchen AI Engine
        </p>
        <p className="text-sm font-medium text-slate-500 leading-relaxed italic">
          {message || "Menghitung nutrisi dan meracik bahan terbaik..."}
        </p>
      </div>
    </div>
  );
}
