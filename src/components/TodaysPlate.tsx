"use client";
import Link from "next/link";
import { DayMealPlan } from "@/types";
import { recipes } from "@/data/recipes";

interface TodaysPlateProps {
  todaysMeals: DayMealPlan | null;
}

function getRecipeTitle(id: string): { title: string; emoji: string } {
  const recipe = recipes.find((r) => r.id === id);
  return recipe
    ? { title: recipe.title, emoji: recipe.emoji }
    : { title: id, emoji: "🍽️" };
}

export default function TodaysPlate({ todaysMeals }: TodaysPlateProps) {
  if (!todaysMeals) return null;

  const meals = [
    { label: "Breakfast", id: todaysMeals.breakfast },
    { label: "Lunch", id: todaysMeals.lunch },
    { label: "Dinner", id: todaysMeals.dinner },
  ];

  return (
    <div className="bg-card rounded-2xl p-5 shadow-sm border border-border mb-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-extrabold text-base">🍽️ Today&apos;s Plate</h3>
        <Link
          href="/meal-plan"
          className="text-sm font-bold text-primary"
        >
          See full week →
        </Link>
      </div>
      <div className="space-y-2">
        {meals.map((meal) => {
          const { title, emoji } = getRecipeTitle(meal.id);
          return (
            <Link
              key={meal.label}
              href={`/recipes/${meal.id}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-bg hover:bg-primary/5 transition-colors"
            >
              <span className="text-xl">{emoji}</span>
              <div className="flex-1">
                <p className="text-xs font-bold text-text-secondary uppercase tracking-wide">
                  {meal.label}
                </p>
                <p className="font-bold text-sm text-text">{title}</p>
              </div>
              <span className="text-text-secondary">›</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
