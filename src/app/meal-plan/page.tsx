"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useProfile } from "@/hooks/useProfile";
import { useMealPlan } from "@/hooks/useMealPlan";
import { CompleteMeal } from "@/types";
import PageHeader from "@/components/PageHeader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarWeek, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { Events } from "@/lib/track";

const DAYS_OF_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function MealBlock({ meal }: { meal: CompleteMeal }) {
  return (
    <div className="bg-bg rounded-xl p-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-bold text-text-secondary uppercase tracking-wide">
          {meal.mealTime}
        </span>
        <span className="text-xs font-bold text-primary">
          {meal.totalCalories} kcal
        </span>
      </div>
      <div className="space-y-0.5">
        {meal.items.map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="font-semibold text-sm text-text">
              {item.recipeId ? (
                <Link href={`/recipes/${item.recipeId}`} className="text-primary hover:underline">
                  {item.name}
                </Link>
              ) : (
                item.name
              )}
            </span>
            <span className="text-xs font-semibold text-text-secondary ml-2 shrink-0">
              {item.portion} · {item.calories}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MealPlanPage() {
  const { bmi, loaded } = useProfile();
  const { plan } = useMealPlan(bmi);

  useEffect(() => {
    Events.mealPlanViewed();
  }, []);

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
        faIcon={faCalendarWeek}
        subtitle={plan.label}
      />

      <div className="bg-primary/10 rounded-2xl p-4 mb-5">
        <p className="font-semibold text-sm text-primary leading-relaxed">
          {plan.description}
        </p>
        <p className="font-bold text-sm text-primary mt-1">
          Target: {plan.dailyCalorieTarget}
        </p>
        {!bmi && (
          <Link
            href="/profile"
            className="inline-block mt-2 font-bold text-sm text-primary underline"
          >
            Complete your profile for a personalized plan →
          </Link>
        )}
      </div>

      <div className="space-y-5">
        {plan.days.map((day) => {
          const isToday = day.day === todayName;
          const meals = [
            day.earlyMorning,
            day.breakfast,
            day.midMorning,
            day.lunch,
            day.eveningSnack,
            day.dinner,
          ].filter(Boolean) as CompleteMeal[];

          return (
            <div
              key={day.day}
              className={`rounded-2xl p-4 border-2 ${
                isToday
                  ? "bg-primary/5 border-primary"
                  : "bg-card border-border"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-base flex items-center gap-1.5">
                  {isToday && <FontAwesomeIcon icon={faLocationDot} className="w-4 h-4 text-primary" />}
                  {day.day}
                  {isToday && (
                    <span className="text-sm font-bold text-primary ml-1">
                      (Today)
                    </span>
                  )}
                </h3>
                <span className="text-sm font-bold text-text-secondary">
                  {day.totalDayCalories} kcal
                </span>
              </div>
              <div className="space-y-2">
                {meals.map((meal) => (
                  <MealBlock key={meal.id} meal={meal} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
