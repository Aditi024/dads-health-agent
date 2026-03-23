"use client";
import { DailyGoals } from "@/types";

interface GoalCardProps {
  goalKey: keyof DailyGoals;
  label: string;
  emoji: string;
  done: boolean;
  onToggle: (key: keyof DailyGoals) => void;
}

export default function GoalCard({ goalKey, label, emoji, done, onToggle }: GoalCardProps) {
  return (
    <button
      onClick={() => onToggle(goalKey)}
      className={`flex items-center gap-3 w-full p-4 rounded-2xl border-2 transition-all duration-200 active:scale-[0.97] ${
        done
          ? "bg-green-50 border-success text-success"
          : "bg-card border-border text-text hover:border-primary/30"
      }`}
    >
      <span className="text-2xl">{emoji}</span>
      <span className="font-bold text-base flex-1 text-left">{label}</span>
      <span className={`text-2xl transition-transform duration-300 ${done ? "scale-110" : "opacity-30"}`}>
        {done ? "✅" : "⬜"}
      </span>
    </button>
  );
}
