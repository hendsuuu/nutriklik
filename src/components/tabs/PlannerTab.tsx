"use client";

import { useState } from "react";
import {
  PieChart,
  ListFilter,
  AlertCircle,
  Sparkles,
  Loader2,
  ShoppingCart,
  ArrowRight,
  Coffee,
  Sun,
  Moon,
} from "lucide-react";
import RecipeDetail from "@/components/RecipeDetail";
import { normalizeRecipe, cleanDayLabel } from "@/lib/helpers";
import {
  RawRecipe,
  NormalizedRecipe,
  Preferences,
  PlannerDay,
  ShoppingItem,
  TabId,
} from "@/lib/types";
import { DIET_GOALS, FREQUENCIES } from "@/lib/constants";

interface PlannerTabProps {
  preferences: Preferences;
  setPreferences: (p: Preferences) => void;
  shoppingList: ShoppingItem[];
  setShoppingList: React.Dispatch<React.SetStateAction<ShoppingItem[]>>;
  setIsLoading: (v: boolean) => void;
  isLoading: boolean;
  setActiveTab: (tab: TabId) => void;
}

export default function PlannerTab({
  preferences,
  setPreferences,
  shoppingList,
  setShoppingList,
  setIsLoading,
  isLoading,
  setActiveTab,
}: PlannerTabProps) {
  const [planDuration, setPlanDuration] = useState(3);
  const [mealFrequency, setMealFrequency] = useState("3x Makan");
  const [showPlannerFilters, setShowPlannerFilters] = useState(false);
  const [plannerDays, setPlannerDays] = useState<PlannerDay[]>([]);
  const [selectedPlannerRecipe, setSelectedPlannerRecipe] =
    useState<RawRecipe | null>(null);
  const [servings, setServings] = useState(1);
  const [openSubst, setOpenSubst] = useState<Record<number, boolean>>({});

  const toggleSubst = (index: number) => {
    setOpenSubst((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const saveToShoppingList = (recipe: NormalizedRecipe) => {
    const newItems: ShoppingItem[] = (recipe.ingredients || []).map((ing) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: String(ing.name || "Bahan"),
      quantity: Number(ing.quantity || 0),
      unit: String(ing.unit || ""),
      checked: false,
      recipeTitle: String(recipe.title || "Resep"),
      displayAmount: `${Number(ing.quantity || 0) * servings} ${String(ing.unit || "")}`,
      totalPrice: (Number(ing.estimatedPrice) || 5000) * servings,
    }));
    setShoppingList((prev) => [...prev, ...newItems]);
    alert("Berhasil disimpan ke Keranjang!");
  };

  const addWholePlanToBasket = () => {
    const allIngredients: ShoppingItem[] = plannerDays.flatMap((day) =>
      (day.meals || []).flatMap((meal) =>
        (meal.ingredients || []).map(
          (ing: {
            name?: string;
            quantity?: number;
            unit?: string;
            estimatedPrice?: number;
          }) => ({
            id: Math.random().toString(36).substr(2, 9),
            name: String(ing.name || "Bahan"),
            quantity: Number(ing.quantity || 0),
            unit: String(ing.unit || ""),
            checked: false,
            recipeTitle: String(meal.title || "Resep"),
            displayAmount: `${Number(ing.quantity || 0) * servings} ${String(ing.unit || "")}`,
            totalPrice: (Number(ing.estimatedPrice) || 5000) * servings,
          }),
        ),
      ),
    );
    setShoppingList((prev) => [...prev, ...allIngredients]);
    setActiveTab("shopping");
  };

  const generatePlanner = async () => {
    setIsLoading(true);
    setPlannerDays([]);
    setSelectedPlannerRecipe(null);
    try {
      const res = await fetch("/api/generate-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planDuration, mealFrequency, preferences }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyusun jadwal");
      setPlannerDays(data.planner);
    } catch (e: unknown) {
      alert(
        e instanceof Error ? e.message : "Gagal menyusun jadwal. Coba lagi.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      {!selectedPlannerRecipe ? (
        <div className="lg:grid lg:grid-cols-[420px,1fr] lg:gap-10 lg:items-start space-y-8 lg:space-y-0">
          {/* ── LEFT COL: planner config card (sticky on desktop) ── */}
          <div className="lg:sticky lg:top-24">
            {/* Planner header card */}
            <div className="bg-emerald-900 rounded-[2.25rem] p-6 sm:p-8 text-white shadow-xl relative overflow-hidden group">
              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-medium tracking-tighter italic">
                    NutriTimeline.
                  </h2>
                  <button
                    onClick={() => setShowPlannerFilters(!showPlannerFilters)}
                    className={`p-2.5 rounded-xl transition-all ${
                      showPlannerFilters
                        ? "bg-white text-emerald-900 shadow-xl"
                        : "bg-white/10 border border-white/10"
                    }`}>
                    <ListFilter size={18} />
                  </button>
                </div>

                {showPlannerFilters && (
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 space-y-5 border border-white/10 animate-slide-down">
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-emerald-300 uppercase tracking-widest flex items-center gap-2">
                        <AlertCircle size={10} /> Pantangan Diet
                      </label>
                      <input
                        type="text"
                        placeholder="Alergi..."
                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-2.5 text-[11px] text-white outline-none"
                        value={preferences.avoidedIngredients}
                        onChange={(e) =>
                          setPreferences({
                            ...preferences,
                            avoidedIngredients: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[8px] font-bold text-emerald-300 uppercase opacity-60 tracking-widest">
                          Diet Goal
                        </label>
                        <select
                          className="w-full bg-transparent text-white text-[10px] font-medium outline-none border-b border-white/20 pb-1"
                          value={preferences.dietGoal}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              dietGoal: e.target.value,
                            })
                          }>
                          {DIET_GOALS.map((o) => (
                            <option
                              key={o}
                              value={o}
                              className="text-slate-900">
                              {o}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[8px] font-bold text-emerald-300 uppercase opacity-60 tracking-widest">
                          Target Harian
                        </label>
                        <input
                          type="number"
                          placeholder="kkal"
                          className="w-full bg-transparent text-white text-[10px] font-medium outline-none border-b border-white/20 pb-1"
                          value={preferences.calorieTarget}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              calorieTarget: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Meal frequency */}
                <div className="space-y-4">
                  <label className="text-[9px] font-bold text-emerald-300 uppercase tracking-widest ml-1">
                    Frekuensi Makan
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {FREQUENCIES.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setMealFrequency(f.id)}
                        className={`p-3 rounded-2xl border-2 transition-all text-left flex flex-col ${
                          mealFrequency === f.id
                            ? "bg-white text-emerald-900 border-white shadow-lg"
                            : "bg-white/5 text-white/40 border-white/10"
                        }`}>
                        <span className="text-[10px] font-bold mb-0.5">
                          {f.label}
                        </span>
                        <span className="text-[7px] font-medium opacity-60 uppercase tracking-tighter">
                          {f.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div className="space-y-4">
                  <label className="text-[9px] font-bold text-emerald-300 uppercase tracking-widest ml-1">
                    Durasi Jadwal
                  </label>
                  <div className="flex justify-between gap-2.5">
                    {[1, 3, 5, 7].map((num) => (
                      <button
                        key={num}
                        onClick={() => setPlanDuration(num)}
                        className={`flex-1 py-3.5 rounded-2xl font-bold text-xs transition-all border-2 ${
                          planDuration === num
                            ? "bg-white text-emerald-900 border-white scale-105 shadow-xl"
                            : "bg-white/5 text-white/40 border-white/10"
                        }`}>
                        {num} Hari
                      </button>
                    ))}
                  </div>
                </div>

                {/* Generate button */}
                <button
                  disabled={isLoading}
                  onClick={generatePlanner}
                  className="w-full h-14 bg-emerald-500 text-white rounded-full font-semibold text-[10px] tracking-[0.25em] uppercase shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 px-6 leading-none">
                  {isLoading ? (
                    <Loader2 className="animate-spin shrink-0" size={18} />
                  ) : (
                    <>
                      <Sparkles
                        className="shrink-0"
                        size={16}
                        fill="currentColor"
                      />
                      <span className="pt-0.5">Susun Meal Plan</span>
                    </>
                  )}
                </button>
              </div>
              <PieChart
                className="absolute -right-16 -bottom-16 text-white/5 rotate-12"
                size={260}
              />
            </div>
          </div>
          {/* ── END LEFT COL ── */}

          {/* ── RIGHT COL: planner results ── */}
          <div>
            {/* Planner results */}
            {plannerDays.length === 0 && (
              <div className="hidden lg:flex items-center justify-center bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-100 min-h-[480px]">
                <div className="text-center space-y-3 px-8">
                  <PieChart size={48} className="text-slate-200 mx-auto" />
                  <p className="text-[11px] font-medium text-slate-300 leading-relaxed italic">
                    Konfigurasi jadwal di sebelah kiri, lalu klik &ldquo;Susun
                    Meal Plan&rdquo;
                  </p>
                </div>
              </div>
            )}
            {plannerDays.length > 0 && (
              <div className="animate-slide-up space-y-10 pb-10">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-[0.2em] italic">
                    Jadwal Aktif
                  </span>
                  <button
                    onClick={addWholePlanToBasket}
                    className="flex items-center gap-2 text-[9px] font-semibold text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100 active:scale-95 shadow-sm transition-all">
                    <ShoppingCart size={12} /> Sinkron Keranjang
                  </button>
                </div>

                {plannerDays.map((day, dIdx) => (
                  <div key={dIdx} className="space-y-4">
                    {/* Day header */}
                    <div className="bg-slate-900 rounded-[1.75rem] p-5 text-white shadow-xl relative overflow-hidden border border-white/5">
                      <div className="flex justify-between items-center relative z-10">
                        <div className="space-y-0.5">
                          <p className="text-[7px] font-semibold text-emerald-400 uppercase tracking-[0.3em]">
                            Harian
                          </p>
                          <h3 className="text-lg font-medium tracking-tight text-white">
                            Hari {cleanDayLabel(day.day)}
                          </h3>
                        </div>
                        <div className="text-right">
                          <p className="text-base font-medium text-emerald-50 tabular-nums">
                            {Number(
                              day.dailyPower?.kcal ||
                                day.dailyPower?.kalori ||
                                0,
                            ).toLocaleString()}{" "}
                            Kcal
                          </p>
                          <p className="text-[7px] font-semibold text-white/40 uppercase tracking-widest">
                            P: {String(day.dailyPower?.protein || "-")} | K:{" "}
                            {String(
                              day.dailyPower?.carbs ||
                                day.dailyPower?.karbohidrat ||
                                "-",
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent pointer-events-none" />
                    </div>

                    {/* Meals */}
                    <div className="space-y-3 pl-3.5 relative">
                      <div className="absolute left-0 top-0 w-0.5 h-full bg-slate-100 rounded-full" />
                      {(day.meals || []).map((mealRaw, mIdx) => {
                        const meal = normalizeRecipe(mealRaw);
                        if (!meal) return null;
                        return (
                          <div
                            key={mIdx}
                            onClick={() => {
                              setSelectedPlannerRecipe(mealRaw);
                              setServings(1);
                              setOpenSubst({});
                            }}
                            className="group relative bg-white p-4 sm:p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all cursor-pointer flex items-center gap-4 border-l-[3px] border-l-transparent hover:border-l-emerald-500 active:scale-[0.99]">
                            <div className="shrink-0 w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-md border border-slate-50 text-slate-300 group-hover:text-emerald-500 transition-all">
                              {String(meal.timeLabel).includes("Pagi") ? (
                                <Coffee size={18} />
                              ) : String(meal.timeLabel).includes("Siang") ? (
                                <Sun size={18} />
                              ) : (
                                <Moon size={18} />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="text-[7px] font-semibold text-emerald-600 uppercase tracking-[0.2em] mb-0.5">
                                {meal.timeLabel}
                              </p>
                              <h4 className="font-medium text-xs text-slate-800 leading-tight group-hover:text-emerald-700">
                                {meal.title}
                              </h4>
                              <p className="text-[8px] font-semibold text-slate-300 mt-1 uppercase tracking-tighter">
                                {meal.calories} kcal
                              </p>
                            </div>
                            <ArrowRight
                              size={14}
                              className="text-slate-200 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <button
                  onClick={addWholePlanToBasket}
                  className="w-full py-5 bg-slate-950 text-white rounded-full font-semibold text-[10px] tracking-[0.3em] uppercase shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3">
                  <ShoppingCart size={18} fill="currentColor" /> Beli Rencana{" "}
                  {planDuration} Hari
                </button>
              </div>
            )}
          </div>
          {/* ── END RIGHT COL ── */}
        </div>
      ) : (
        <RecipeDetail
          recipe={selectedPlannerRecipe}
          onClose={() => setSelectedPlannerRecipe(null)}
          servings={servings}
          setServings={setServings}
          openSubst={openSubst}
          toggleSubst={toggleSubst}
          saveToShoppingList={saveToShoppingList}
        />
      )}
    </div>
  );
}
