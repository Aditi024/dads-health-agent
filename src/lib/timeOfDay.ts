import { TimeOfDay } from "@/types";

export function getTimeOfDay(hour?: number): TimeOfDay {
  const h = hour ?? new Date().getHours();
  if (h >= 5 && h < 12) return "morning";
  if (h >= 12 && h < 17) return "afternoon";
  return "evening";
}

export function getGreeting(timeOfDay: TimeOfDay): string {
  switch (timeOfDay) {
    case "morning":
      return "Good morning, Hitesh";
    case "afternoon":
      return "Good afternoon, Hitesh";
    case "evening":
      return "Good evening, Hitesh";
  }
}

export function getTimeEmoji(timeOfDay: TimeOfDay): string {
  switch (timeOfDay) {
    case "morning":
      return "🌅";
    case "afternoon":
      return "☀️";
    case "evening":
      return "🌙";
  }
}
