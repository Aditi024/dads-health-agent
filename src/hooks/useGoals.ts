"use client";
import { useState, useEffect, useCallback } from "react";
import { DailyGoals } from "@/types";
import { Events } from "@/lib/track";

const GOALS_KEY = "dha-daily-goals";

function getTodayKey(): string {
  return new Date().toISOString().split("T")[0];
}

const defaultGoals: DailyGoals = {
  walk: false,
  ateWell: false,
  water: false,
  stretch: false,
  medicines: false,
};

export function useGoals() {
  const [goals, setGoals] = useState<DailyGoals>(defaultGoals);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const todayKey = getTodayKey();
    const stored = localStorage.getItem(`${GOALS_KEY}-${todayKey}`);
    if (stored) {
      setGoals(JSON.parse(stored));
    }
    setLoaded(true);
  }, []);

  const toggleGoal = useCallback(
    (key: keyof DailyGoals) => {
      setGoals((prev) => {
        const newValue = !prev[key];
        const updated = { ...prev, [key]: newValue };
        const todayKey = getTodayKey();
        localStorage.setItem(
          `${GOALS_KEY}-${todayKey}`,
          JSON.stringify(updated)
        );
        if (newValue) Events.goalCompleted(key);
        else Events.goalUnchecked(key);
        return updated;
      });
    },
    []
  );

  const completedCount = Object.values(goals).filter(Boolean).length;
  const totalCount = Object.keys(goals).length;

  return { goals, toggleGoal, completedCount, totalCount, loaded };
}
