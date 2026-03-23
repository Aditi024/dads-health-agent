"use client";
import { useState, useEffect } from "react";

const STREAK_KEY = "dha-streak";
const LAST_VISIT_KEY = "dha-last-visit";

function getTodayKey(): string {
  return new Date().toISOString().split("T")[0];
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

export function useStreak() {
  const [streak, setStreak] = useState(0);
  const [isReturning, setIsReturning] = useState(false);

  useEffect(() => {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    const lastVisit = localStorage.getItem(LAST_VISIT_KEY);
    const storedStreak = parseInt(localStorage.getItem(STREAK_KEY) || "0", 10);

    if (lastVisit === today) {
      setStreak(storedStreak);
    } else if (lastVisit === yesterday) {
      const newStreak = storedStreak + 1;
      setStreak(newStreak);
      localStorage.setItem(STREAK_KEY, String(newStreak));
      localStorage.setItem(LAST_VISIT_KEY, today);
    } else {
      // streak broken or first visit
      if (lastVisit && lastVisit !== today) {
        setIsReturning(true);
      }
      setStreak(1);
      localStorage.setItem(STREAK_KEY, "1");
      localStorage.setItem(LAST_VISIT_KEY, today);
    }
  }, []);

  return { streak, isReturning };
}
