"use client";
import Link from "next/link";
import { useProfile } from "@/hooks/useProfile";
import { useMealPlan } from "@/hooks/useMealPlan";
import { recipes } from "@/data/recipes";
import PageHeader from "@/components/PageHeader";

const DAYS_OF_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function getRecipeTitle(id: string) {
  const recipe = recipes.find((r) => r.id === id);
  return recipe ? { title: recipe.title, emoji: recipe.emoji } : { title: id, emoji: "🍽️" };
}

export default function MealPlanPage() {
  const { bmi, loaded } = useProfile();
  const { plan, todaysMeals } = useMealPlan(bmi);

  const todayName = DAYS_OF_WEEK[new Date().getDay()];

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-xl font-bold text-text-secondary">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Weekly Meal Plan"
        emoji="🍽️"
        subtitle={plan.label}
      />

      <div className="bg-primary/10 rounded-2xl p-4 mb-5">
        <p className="font-semibold text-sm text-primary leading-relaxed">
          {plan.description}
        </p>
        {!bmi && (
          <Link
            href="/profile"
            className="inline-block mt-2 font-bold text-sm text-primary underline"
          >
            Set up your profile for a personalized plan →
          </Link>
        )}
      </div>

      <div className="space-y-4">
        {plan.days.map((day) => {
          const isToday = day.day === todayName;
          const meals = [
            { label: "Breakfast", id: day.breakfast },
            { label: "Lunch", id: day.lunch },
            { label: "Dinner", id: day.dinner },
          ];

          return (
            <div
              key={day.day}
              className={`rounded-2xl p-4 border-2 ${
                isToday
                  ? "bg-primary/5 border-primary"
                  : "bg-card border-border"
              }`}
            >
              <h3 className="font-extrabold text-base mb-2">
                {isToday && "📍 "}
                {day.day}
                {isToday && (
                  <span className="text-sm font-bold text-primary ml-2">
                    (Today)
                  </span>
                )}
              </h3>
              <div className="space-y-2">
                {meals.map((meal) => {
                  const { title, emoji } = getRecipeTitle(meal.id);
                  return (
                    <Link
                      key={meal.label}
                      href={`/recipes/${meal.id}`}
                      className="flex items-center gap-2 p-2 rounded-xl hover:bg-primary/5 transition-colors"
                    >
                      <span className="text-lg">{emoji}</span>
                      <span className="text-xs font-bold text-text-secondary uppercase w-16">
                        {meal.label}
                      </span>
                      <span className="font-bold text-sm text-text flex-1">
                        {title}
                      </span>
                      <span className="text-text-secondary text-sm">›</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
