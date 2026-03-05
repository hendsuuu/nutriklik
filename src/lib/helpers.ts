import { NormalizedRecipe, RawRecipe } from "./types";

/**
 * Memastikan value aman untuk dirender (bukan objek)
 */
const toSafeString = (val: unknown): string => {
  if (val === undefined || val === null) return "-";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
};

/**
 * Normalize raw AI recipe response to a consistent structure.
 * Prevents undefined, NaN, & "Objects are not valid as React child" errors.
 */
export const normalizeRecipe = (
  raw: RawRecipe | null,
): NormalizedRecipe | null => {
  if (!raw) return null;

  const nutritionData: Record<string, string> = {};
  const rawNutrition =
    raw.nutritionFacts || raw.informasi_nutrisi || raw.nutrition || {};
  Object.entries(rawNutrition).forEach(([k, v]) => {
    nutritionData[k] = toSafeString(v);
  });

  return {
    title: toSafeString(
      raw.title || raw.name || raw.judul || "Resep NutriKlik",
    ),
    calories: Number(raw.calories || raw.kcal || raw.energi || 0),
    timeLabel: toSafeString(
      raw.timeLabel || raw.waktu || raw.label || "Saran Menu",
    ),
    cookingTime: toSafeString(raw.cookingTime || raw.durasi || "20-30 Menit"),
    nutritionFacts: nutritionData,
    ingredients: Array.isArray(raw.ingredients)
      ? raw.ingredients
      : Array.isArray(raw.bahan)
        ? raw.bahan
        : [],
    instructions: Array.isArray(raw.instructions)
      ? raw.instructions
      : Array.isArray(raw.langkah)
        ? raw.langkah
        : typeof raw.instructions === "string"
          ? raw.instructions.split("\n")
          : [],
  };
};

/**
 * Parse AI JSON response, extracting the JSON array from possible surrounding text.
 */
export const cleanAIResponse = (rawText: string): RawRecipe[] => {
  try {
    const jsonMatch = rawText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return Array.isArray(parsed) ? parsed : [parsed];
    }
    throw new Error("Format AI tidak terbaca.");
  } catch (e) {
    console.error("AI Parse Error:", e, rawText);
    throw new Error("Gagal mengolah data. Klik tombol sekali lagi.");
  }
};

/**
 * Membersihkan penomoran hari agar tidak dobel
 */
export const cleanDayLabel = (day: string | number): string => {
  if (typeof day === "number") return String(day);
  const match = String(day).match(/\d+/);
  return match ? match[0] : String(day);
};
