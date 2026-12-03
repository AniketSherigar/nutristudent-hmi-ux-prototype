
export interface MacroNutrients {
  protein: number;
  carbs: number;
  fats: number;
  calories: number;
}

export interface Ingredient {
  item: string;
  amount: string;
  estimatedCost: number;
  category: string;
}

export interface Meal {
  id: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  description: string;
  macros: MacroNutrients;
  ingredients: Ingredient[];
  cookingTimeMinutes: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  instructions?: string[];
  imageUrl?: string;
}

export interface DayPlan {
  day: string;
  meals: Meal[];
  totalCost: number;
  totalCalories: number;
}

export interface WeeklyPlan {
  days: DayPlan[];
  totalWeeklyCost: number;
  generatedDate: string;
}

export interface PriceSentinelItem {
  id: string;
  item: string;
  lastPrice?: number;
  aiTrend?: 'up' | 'down' | 'stable';
  marketAverage?: number;
  lastUpdated?: string;
  sources?: { title: string; uri: string }[];
}

export interface UserPreferences {
  budget: number;
  dietaryRestrictions: string[];
  cookingSkill: 'Beginner' | 'Intermediate' | 'Advanced';
  goals: string;
  allergies: string[];
  language: string;
  location?: string;
}

export interface ShoppingItem extends Ingredient {
  checked: boolean;
  day: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export type ViewType = 'planner' | 'shopping' | 'community' | 'settings' | 'coach' | 'sentinel' | 'about' | 'career';
