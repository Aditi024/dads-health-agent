export interface Medication {
  id: string;
  name: string;
  dosage: string;
  timing: "Morning" | "Afternoon" | "Night";
  notes: string;
}

export interface MedicationTaken {
  [medicationId: string]: boolean;
}

export interface DailyGoals {
  walk: boolean;
  ateWell: boolean;
  water: boolean;
  stretch: boolean;
  medicines: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  emoji: string;
  mealType: "Breakfast" | "Lunch" | "Dinner" | "Snack";
  prepTime: string;
  calories: number;
  servingSize: string;
  tags: string[];
  ingredients: string[];
  steps: string[];
  whyGood: string;
}

export interface Workout {
  id: string;
  title: string;
  emoji: string;
  duration: string;
  difficulty: "Easy" | "Moderate";
  steps: string[];
  benefit: string;
  safetyNote: string;
}

export interface Food {
  name: string;
  emoji: string;
  category: string;
  why: string;
  type: "recommended" | "limit";
}

export interface EducationTopic {
  id: string;
  title: string;
  emoji: string;
  content: string;
}

export interface HealthNugget {
  id: number;
  text: string;
}

export interface UserProfile {
  weightKg: number | null;
  heightCm: number | null;
  age: number | null;
  onboarded: boolean;
}

export interface BMIResult {
  value: number;
  category: "Underweight" | "Normal" | "Overweight" | "Obese";
  color: string;
}

export interface MealItem {
  name: string;
  portion: string;
  calories: number;
  recipeId?: string;
}

export interface CompleteMeal {
  id: string;
  label: string;
  mealTime: "Early Morning" | "Breakfast" | "Mid-Morning" | "Lunch" | "Evening Snack" | "Dinner";
  items: MealItem[];
  totalCalories: number;
}

export interface DayMealPlan {
  day: string;
  earlyMorning?: CompleteMeal;
  breakfast: CompleteMeal;
  midMorning?: CompleteMeal;
  lunch: CompleteMeal;
  eveningSnack?: CompleteMeal;
  dinner: CompleteMeal;
  totalDayCalories: number;
}

export interface WeeklyMealPlan {
  id: string;
  bmiCategory: "Underweight" | "Normal" | "Overweight" | "Obese";
  label: string;
  description: string;
  dailyCalorieTarget: string;
  days: DayMealPlan[];
}

export type TimeOfDay = "morning" | "afternoon" | "evening";
