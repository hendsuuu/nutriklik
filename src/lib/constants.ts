import { Preferences } from "./types";

export const DIET_GOALS = [
  "Umum",
  "Turun Berat Badan",
  "Membentuk Otot",
  "Ramah Lambung (GERD/Maag)",
  "Rendah Purin (Asam Urat)",
  "Bebas Olahan (Clean Eating)",
  "Ramah Gula Darah",
  "PCOS Friendly",
  "Rendah Natrium",
];

export const TEXTURES = [
  "Bebas",
  "Berkuah & Hangat",
  "Kering & Renyah",
  "Segar & Dingin",
];

export const COOKING_TIMES = ["< 15 Menit", "15-30 Menit", "> 30 Menit"];

export const MEAL_TYPES = ["Sarapan", "Makan Siang", "Makan Malam", "Cemilan"];

export const ACTIVITY_LEVELS = ["Sedentary", "Aktif", "Atlet"];

export const BUDGETS = ["Hemat", "Sedang", "Premium"];

export const EQUIPMENTS = [
  "Hanya Kompor",
  "Air Fryer",
  "Tanpa Oven",
  "Lengkap",
];

export const FREQUENCIES = [
  { id: "1x Makan", label: "1x (OMAD)", desc: "Padat Nutrisi" },
  { id: "2x Makan", label: "2x (Intermittent)", desc: "Siang & Malam" },
  { id: "3x Makan", label: "3x (Standard)", desc: "Pagi-Malam" },
  { id: "3x + Snack", label: "3x + Camilan", desc: "Energi Ekstra" },
];

export const DEFAULT_PREFERENCES: Preferences = {
  avoidedIngredients: "",
  budget: "Sedang",
  dietGoal: "Umum",
  cookingTime: "15-30 Menit",
  mealType: "Makan Siang",
  equipment: "Lengkap",
  activityLevel: "Aktif",
  dietarySpecialty: "Umum",
  calorieTarget: "",
  texture: "Bebas",
};
