"use client";
import { useMemo } from "react";
import { BMIResult, DayMealPlan } from "@/types";
import { mealPlans } from "@/data/mealPlans";
import { recipes } from "@/data/recipes";
import { getBMICategoryForMealPlan } from "@/lib/bmi";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function useMealPlan(bmi: BMIResult | null) {
  const plan = useMemo(() => {
    const category = getBMICategoryForMealPlan(bmi);
    return (
      mealPlans.find((p) => p.bmiCategory === category) || mealPlans[1]
    );
  }, [bmi]);

  const todaysMeals: DayMealPlan | null = useMemo(() => {
    const dayName = DAYS[new Date().getDay()];
    return plan.days.find((d) => d.day === dayName) || null;
  }, [plan]);

  const getRecipe = (id: string) => recipes.find((r) => r.id === id);

  return { plan, todaysMeals, getRecipe };
}
