"use client";
import { useState, useEffect } from "react";
import { TimeOfDay } from "@/types";
import { getTimeOfDay, getGreeting, getTimeEmoji } from "@/lib/timeOfDay";

export function useGreeting() {
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("morning");
  const [greeting, setGreeting] = useState("Good morning, Hitesh");
  const [emoji, setEmoji] = useState("🌅");

  useEffect(() => {
    const tod = getTimeOfDay();
    setTimeOfDay(tod);
    setGreeting(getGreeting(tod));
    setEmoji(getTimeEmoji(tod));

    const interval = setInterval(() => {
      const newTod = getTimeOfDay();
      if (newTod !== tod) {
        setTimeOfDay(newTod);
        setGreeting(getGreeting(newTod));
        setEmoji(getTimeEmoji(newTod));
      }
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return { timeOfDay, greeting, emoji };
}
