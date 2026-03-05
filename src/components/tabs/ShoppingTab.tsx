"use client";

import { Trash2, Share2, ShoppingCart, Check, Sparkles } from "lucide-react";
import { ShoppingItem } from "@/lib/types";

interface ShoppingTabProps {
  shoppingList: ShoppingItem[];
  setShoppingList: React.Dispatch<React.SetStateAction<ShoppingItem[]>>;
}

export default function ShoppingTab({
  shoppingList,
  setShoppingList,
}: ShoppingTabProps) {
  const total = shoppingList.reduce(
    (acc, curr) => acc + (Number(curr.totalPrice) || 0),
    0,
  );

  const downloadList = () => {
    const text = `NUTRIKLIK by JAGORESEP\n\n${shoppingList
      .map(
        (item) =>
          `${item.checked ? "[V]" : "[ ]"} ${item.name} (${item.displayAmount})`,
      )
      .join("\n")}\n\nTOTAL: Rp${total.toLocaleString()}`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Daftar_Belanja.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(
      `Daftar Belanja NutriKlik saya:\n\n${shoppingList
        .filter((i) => !i.checked)
        .map((i) => `- ${i.name} (${i.displayAmount})`)
        .join("\n")}`,
    );
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  return (
    <div className="space-y-8 animate-slide-right pb-10">
      {/* Header */}
      <div className="flex justify-between items-end px-1 pt-2">
        <div>
          <h2 className="text-xl font-bold tracking-tighter leading-none mb-1 italic text-emerald-500">
            Keranjang.
          </h2>
          <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest">
            {shoppingList.length} Bahan Terdaftar
          </p>
        </div>
        <div className="flex gap-2.5">
          <button
            onClick={() => setShoppingList([])}
            className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center border border-red-100 active:scale-90 transition-all hover:bg-red-500 hover:text-white shadow-sm">
            <Trash2 size={18} />
          </button>
          <button
            onClick={shareWhatsApp}
            className="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100 active:scale-90 transition-all">
            <Share2 size={18} />
          </button>
        </div>
      </div>

      {shoppingList.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] p-20 sm:p-24 text-center border-2 border-dashed border-slate-100 shadow-inner">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
            <ShoppingCart size={32} />
          </div>
          <h3 className="font-semibold text-emerald-500 text-[10px] mb-2 uppercase tracking-widest opacity-30">
            Kosong
          </h3>
          <p className="text-[10px] font-medium text-slate-300 px-8 leading-relaxed italic text-center">
            &ldquo;Ramu menu di Home atau susun NutriTimeline-mu.&rdquo;
          </p>
        </div>
      ) : (
        <div className="lg:grid lg:grid-cols-[1fr,320px] lg:gap-8 lg:items-start space-y-6 lg:space-y-0">
          {/* ── LEFT: items list ── */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-50 overflow-hidden divide-y divide-slate-50">
            {shoppingList.map((item) => (
              <div
                key={item.id}
                className={`p-4 sm:p-5 flex items-center justify-between transition-all ${
                  item.checked
                    ? "bg-slate-50/50 opacity-60"
                    : "hover:bg-slate-50"
                }`}>
                <div className="flex items-center gap-4 sm:gap-5">
                  <button
                    onClick={() =>
                      setShoppingList((prev) =>
                        prev.map((i) =>
                          i.id === item.id ? { ...i, checked: !i.checked } : i,
                        ),
                      )
                    }
                    className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all shrink-0 ${
                      item.checked
                        ? "bg-emerald-500 border-emerald-500 shadow-sm shadow-emerald-100"
                        : "border-slate-200 bg-white"
                    }`}>
                    {item.checked && (
                      <Check size={14} className="text-white" strokeWidth={3} />
                    )}
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-medium truncate ${
                        item.checked
                          ? "line-through text-slate-400"
                          : "text-slate-900"
                      }`}>
                      {item.name}
                    </p>
                    <p className="text-[8px] text-slate-400 font-semibold uppercase mt-1 tracking-tighter truncate">
                      {item.displayAmount} &bull;{" "}
                      {item.recipeTitle?.slice(0, 15)}...
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 tabular-nums shrink-0 ml-2">
                  Rp{Number(item.totalPrice || 0).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          {/* ── END LEFT ── */}

          {/* ── RIGHT: total card (sticky on desktop) ── */}
          <div className="lg:sticky lg:top-24">
            {/* Total card */}
            <div className="bg-slate-950 rounded-[2.25rem] p-8 sm:p-10 text-white shadow-2xl relative overflow-hidden border border-white/5 text-center">
              <div className="relative z-10 space-y-6">
                <div>
                  <p className="text-[9px] font-medium text-emerald-400 uppercase tracking-[0.4em] mb-2 opacity-80">
                    Estimasi Belanja
                  </p>
                  <h3 className="text-3xl font-medium tracking-tighter tabular-nums text-white">
                    <span className="text-xl mr-1 opacity-30">Rp</span>
                    {total.toLocaleString()}
                  </h3>
                </div>
                <button
                  onClick={downloadList}
                  className="w-full py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl text-[9px] font-semibold uppercase tracking-[0.2em] border border-white/10 transition-all active:scale-[0.98]">
                  Unduh Daftar (.txt)
                </button>
              </div>
              <Sparkles
                className="absolute -right-8 -bottom-8 text-white/5 pointer-events-none"
                size={200}
              />
            </div>
          </div>
          {/* ── END RIGHT ── */}
        </div>
      )}
    </div>
  );
}
