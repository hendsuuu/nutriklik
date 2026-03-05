// --- Types ---

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  substitution?: string;
  pengganti?: string;
  estimatedPrice?: number;
}

export interface NormalizedRecipe {
  title: string;
  calories: number;
  timeLabel: string;
  cookingTime: string;
  nutritionFacts: Record<string, string>;
  ingredients: Ingredient[];
  instructions: string[];
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  checked: boolean;
  recipeTitle: string;
  displayAmount: string;
  totalPrice: number;
}

export interface DailyPower {
  kcal?: number;
  kalori?: number;
  protein?: string;
  carbs?: string;
  karbohidrat?: string;
}

export interface PlannerDay {
  day: string | number;
  dailyPower?: DailyPower;
  meals: RawRecipe[];
}

// Raw recipe from API (any shape)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type RawRecipe = Record<string, any>;

export interface Preferences {
  avoidedIngredients: string;
  budget: string;
  dietGoal: string;
  cookingTime: string;
  mealType: string;
  equipment: string;
  activityLevel: string;
  dietarySpecialty: string;
  calorieTarget: string;
  texture: string;
}

export type TabId = "home" | "planner" | "shopping";
