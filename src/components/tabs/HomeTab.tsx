"use client";

import { useState } from "react";
import {
  ChefHat,
  Camera,
  X,
  ArrowRight,
  AlertCircle,
  Heart,
  Target,
  UtensilsCrossed,
  Soup,
  Clock,
  Hammer,
  Activity,
  Coins,
  ImageIcon,
} from "lucide-react";
import FilterPill from "@/components/FilterPill";
import RecipeDetail from "@/components/RecipeDetail";
import { normalizeRecipe, cleanAIResponse } from "@/lib/helpers";
import {
  RawRecipe,
  NormalizedRecipe,
  Preferences,
  ShoppingItem,
} from "@/lib/types";
import {
  DIET_GOALS,
  TEXTURES,
  COOKING_TIMES,
  MEAL_TYPES,
  ACTIVITY_LEVELS,
  BUDGETS,
  EQUIPMENTS,
} from "@/lib/constants";

interface HomeTabProps {
  preferences: Preferences;
  setPreferences: (p: Preferences) => void;
  shoppingList: ShoppingItem[];
  setShoppingList: React.Dispatch<React.SetStateAction<ShoppingItem[]>>;
  setIsLoading: (v: boolean) => void;
}

export default function HomeTab({
  preferences,
  setPreferences,
  shoppingList,
  setShoppingList,
  setIsLoading,
}: HomeTabProps) {
  const [ingredientsInput, setIngredientsInput] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showCameraArea, setShowCameraArea] = useState(false);
  const [recipeOptions, setRecipeOptions] = useState<RawRecipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<RawRecipe | null>(null);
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

  const generateHomeRecipes = async () => {
    setIsLoading(true);
    setRecipeOptions([]);
    setSelectedRecipe(null);
    try {
      const res = await fetch("/api/generate-recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredientsInput, preferences }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal membuat resep");
      setRecipeOptions(data.recipes);
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : "Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  };

  const recipeCards = recipeOptions.map((raw, idx) => {
    const recipe = normalizeRecipe(raw);
    if (!recipe) return null;
    return (
      <div
        key={idx}
        onClick={() => {
          setSelectedRecipe(raw);
          setServings(1);
          setOpenSubst({});
        }}
        className="group bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex items-center gap-5 cursor-pointer hover:shadow-lg transition-all border-l-[3px] border-l-transparent hover:border-l-emerald-500 active:scale-[0.99]">
        <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center font-bold text-base border border-emerald-100/50 shadow-inner">
          0{idx + 1}
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-sm text-slate-800 leading-tight group-hover:text-emerald-700">
            {recipe.title}
          </h4>
          <p className="text-[9px] font-semibold text-slate-300 mt-1 uppercase tracking-tight">
            {recipe.calories} kcal &bull; {recipe.cookingTime}
          </p>
        </div>
        <ArrowRight
          size={16}
          className="text-slate-200 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all"
        />
      </div>
    );
  });

  return (
    <div className="animate-fade-in lg:grid lg:grid-cols-[1fr,440px] lg:gap-10 lg:items-start space-y-8 lg:space-y-0">
      {/* ===== LEFT COLUMN: form area (always on desktop, hidden on mobile when detail shown) ===== */}
      <div className={`space-y-8 ${selectedRecipe ? "hidden lg:block" : ""}`}>
        {/* Hero input area */}
        <div className="bg-slate-900 rounded-[2.25rem] p-6 sm:p-7 text-white shadow-xl relative overflow-hidden group border border-white/5">
          <div className="relative z-10 space-y-5">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[8px] font-medium uppercase tracking-widest text-emerald-400">
                Personal Assistant
              </span>
            </div>
            <h2 className="text-xl font-medium leading-tight text-white">
              Ramu Menu <br />
              <span className="text-emerald-400 italic font-normal">
                Sekarang.
              </span>
            </h2>
            <div className="space-y-4">
              <textarea
                placeholder="Punya bahan apa/Mau menu apa ? (Contoh: Burger Sehat)"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-xs outline-none focus:bg-white/10 h-32 resize-none transition-all shadow-inner text-white placeholder:text-white/20 font-medium"
                value={ingredientsInput}
                onChange={(e) => setIngredientsInput(e.target.value)}
              />
              {!showCameraArea ? (
                <button
                  onClick={() => setShowCameraArea(true)}
                  className="flex items-center gap-2 text-[9px] font-medium text-slate-400 uppercase tracking-widest hover:text-emerald-400 w-fit px-1 transition-colors">
                  <ImageIcon size={14} /> Gunakan Foto / Scan Kulkas ?
                </button>
              ) : (
                <div className="flex gap-3 animate-slide-down">
                  <div className="relative flex-1">
                    <input
                      type="file"
                      className="absolute inset-0 opacity-0 z-10 cursor-pointer"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () =>
                            setSelectedImage(reader.result as string);
                          reader.readAsDataURL(file);
                        }
                      }}
                      accept="image/*"
                    />
                    <button
                      className={`w-full py-3.5 rounded-2xl border-2 flex items-center justify-center gap-2 text-[9px] font-medium uppercase transition-all ${
                        selectedImage
                          ? "bg-emerald-500 border-emerald-500 shadow-lg text-white"
                          : "border-white/10 hover:border-emerald-400 text-white/50"
                      }`}>
                      <Camera size={16} /> Scan Bahan
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedImage(null);
                      setShowCameraArea(false);
                    }}
                    className="p-3.5 bg-white/10 text-white/50 rounded-2xl hover:bg-red-400 transition-all shadow-lg">
                    <X size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
          <ChefHat
            className="absolute -right-16 -bottom-16 text-white/5 rotate-12"
            size={240}
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 bg-slate-50/50 p-5 sm:p-6 rounded-[2rem] border border-slate-100 shadow-inner">
          <FilterPill
            icon={Heart}
            label="Target Diet"
            value={preferences.dietGoal}
            options={DIET_GOALS}
            onChange={(v) => setPreferences({ ...preferences, dietGoal: v })}
          />
          <div className="flex flex-col gap-1 w-full">
            <label className="text-[8px] font-bold text-slate-400 uppercase tracking-widest ml-1">
              Target Kalori
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500 opacity-60">
                <Target size={14} />
              </div>
              <input
                type="number"
                placeholder="kkal"
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-9 pr-4 py-3 text-[11px] font-medium text-slate-700 outline-none focus:ring-1 focus:ring-emerald-500/20"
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
          <FilterPill
            icon={UtensilsCrossed}
            label="Waktu Makan"
            value={preferences.mealType}
            options={MEAL_TYPES}
            onChange={(v) => setPreferences({ ...preferences, mealType: v })}
          />
          <FilterPill
            icon={Soup}
            label="Tekstur"
            value={preferences.texture}
            options={TEXTURES}
            onChange={(v) => setPreferences({ ...preferences, texture: v })}
          />
          <FilterPill
            icon={Clock}
            label="Durasi Masak"
            value={preferences.cookingTime}
            options={COOKING_TIMES}
            onChange={(v) => setPreferences({ ...preferences, cookingTime: v })}
          />
          <FilterPill
            icon={Hammer}
            label="Alat Masak"
            value={preferences.equipment}
            options={EQUIPMENTS}
            onChange={(v) => setPreferences({ ...preferences, equipment: v })}
          />
          <FilterPill
            icon={Activity}
            label="Aktivitas"
            value={preferences.activityLevel}
            options={ACTIVITY_LEVELS}
            onChange={(v) =>
              setPreferences({ ...preferences, activityLevel: v })
            }
          />
          <FilterPill
            icon={Coins}
            label="Budget"
            value={preferences.budget}
            options={BUDGETS}
            onChange={(v) => setPreferences({ ...preferences, budget: v })}
          />
        </div>

        {/* Allergens */}
        <div className="space-y-3 px-1">
          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 ml-1">
            <AlertCircle size={12} className="text-orange-400" /> Pantangan /
            Alergi
          </label>
          <input
            type="text"
            placeholder="Bahan yang Anda hindari..."
            className="w-full bg-white border border-slate-100 rounded-2xl px-5 py-3.5 text-[11px] font-medium text-slate-700 outline-none focus:border-emerald-500/30 shadow-sm transition-all"
            value={preferences.avoidedIngredients}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                avoidedIngredients: e.target.value,
              })
            }
          />
        </div>

        {/* Generate button */}
        <button
          onClick={generateHomeRecipes}
          className="w-full py-4 bg-emerald-500 text-white rounded-[2rem] font-semibold text-[11px] uppercase tracking-widest shadow-xl shadow-emerald-100 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2.5">
          Buat Menu Sekarang
        </button>

        {/* Mobile-only: recipe cards below input */}
        {recipeOptions.length > 0 && (
          <div className="space-y-4 lg:hidden">{recipeCards}</div>
        )}
      </div>
      {/* ===== END LEFT COLUMN ===== */}

      {/* ===== RIGHT COLUMN: results panel (desktop) / detail (both) ===== */}
      <div className="lg:sticky lg:top-24">
        {selectedRecipe ? (
          /* RecipeDetail — full on mobile, right col on desktop */
          <RecipeDetail
            recipe={selectedRecipe}
            onClose={() => setSelectedRecipe(null)}
            servings={servings}
            setServings={setServings}
            openSubst={openSubst}
            toggleSubst={toggleSubst}
            saveToShoppingList={saveToShoppingList}
          />
        ) : (
          /* Desktop recipe cards in right panel */
          <div className="hidden lg:block space-y-4">
            {recipeOptions.length === 0 ? (
              <div className="bg-slate-50 rounded-[2rem] p-16 text-center border-2 border-dashed border-slate-100 flex flex-col items-center gap-4">
                <ChefHat size={48} className="text-slate-200" />
                <p className="text-[11px] font-medium text-slate-300 leading-relaxed italic px-4">
                  Masukkan bahan atau nama menu, lalu klik &ldquo;Buat Menu
                  Sekarang&rdquo;
                </p>
              </div>
            ) : (
              recipeCards
            )}
          </div>
        )}
      </div>
      {/* ===== END RIGHT COLUMN ===== */}
    </div>
  );
}
