"use client";
import Link from "next/link";
import { DayMealPlan, CompleteMeal } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUtensils, faChevronRight } from "@fortawesome/free-solid-svg-icons";

interface TodaysPlateProps {
  todaysMeals: DayMealPlan | null;
}

function MealSlot({ meal }: { meal: CompleteMeal }) {
  return (
    <div className="p-3 rounded-xl bg-bg">
      <div className="flex items-center justify-between mb-1.5">
        <p className="text-xs font-bold text-text-secondary uppercase tracking-wide">
          {meal.mealTime}
        </p>
        <span className="text-xs font-bold text-primary">
          {meal.totalCalories} kcal
        </span>
      </div>
      <div className="space-y-0.5">
        {meal.items.map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="font-semibold text-sm text-text">
              {item.recipeId ? (
                <Link href={`/recipes/${item.recipeId}`} className="text-primary underline-offset-2 hover:underline">
                  {item.name}
                </Link>
              ) : (
                item.name
              )}
            </span>
            <span className="text-xs font-semibold text-text-secondary ml-2 shrink-0">
              {item.portion}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TodaysPlate({ todaysMeals }: TodaysPlateProps) {
  if (!todaysMeals) return null;

  const mealSlots = [
    todaysMeals.earlyMorning,
    todaysMeals.breakfast,
    todaysMeals.midMorning,
    todaysMeals.lunch,
    todaysMeals.eveningSnack,
    todaysMeals.dinner,
  ].filter(Boolean) as CompleteMeal[];

  return (
    <div className="bg-card rounded-2xl p-5 shadow-sm border border-border mb-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-extrabold text-base flex items-center gap-2">
          <FontAwesomeIcon icon={faUtensils} className="w-5 h-5 text-primary" />
          Today&apos;s Plate
        </h3>
        <div className="text-right">
          <Link href="/meal-plan" className="text-sm font-bold text-primary flex items-center gap-1">
            Full week
            <FontAwesomeIcon icon={faChevronRight} className="w-3 h-3" />
          </Link>
          <p className="text-xs font-bold text-text-secondary">
            {todaysMeals.totalDayCalories} kcal total
          </p>
        </div>
      </div>
      <div className="space-y-2">
        {mealSlots.map((meal) => (
          <MealSlot key={meal.id} meal={meal} />
        ))}
      </div>
    </div>
  );
}
