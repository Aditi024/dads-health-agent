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
}

export interface BMIResult {
  value: number;
  category: "Underweight" | "Normal" | "Overweight" | "Obese";
  color: string;
}

export interface DayMealPlan {
  day: string;
  breakfast: string; // recipe ID
  lunch: string;
  dinner: string;
}

export interface WeeklyMealPlan {
  id: string;
  bmiCategory: "Underweight" | "Normal" | "Overweight" | "Obese";
  label: string;
  description: string;
  days: DayMealPlan[];
}

export type TimeOfDay = "morning" | "afternoon" | "evening";
