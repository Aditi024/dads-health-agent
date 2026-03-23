import { track } from "@vercel/analytics";

export function trackEvent(name: string, properties?: Record<string, string | number | boolean>) {
  track(name, properties);
}

export const Events = {
  medicineTaken: (name: string) => trackEvent("medicine_taken", { medicine: name }),
  medicineUntaken: (name: string) => trackEvent("medicine_untaken", { medicine: name }),
  medicineAdded: (name: string) => trackEvent("medicine_added", { medicine: name }),
  medicineDeleted: (name: string) => trackEvent("medicine_deleted", { medicine: name }),
  goalCompleted: (goal: string) => trackEvent("goal_completed", { goal }),
  goalUnchecked: (goal: string) => trackEvent("goal_unchecked", { goal }),
  onboardingCompleted: (bmi: number) => trackEvent("onboarding_completed", { bmi }),
  profileUpdated: () => trackEvent("profile_updated"),
  mealPlanViewed: () => trackEvent("meal_plan_viewed"),
  recipeViewed: (recipe: string) => trackEvent("recipe_viewed", { recipe }),
  workoutViewed: (workout: string) => trackEvent("workout_viewed", { workout }),
  notificationEnabled: () => trackEvent("notification_enabled"),
} as const;
