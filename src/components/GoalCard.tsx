"use client";
import { DailyGoals } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { faSquare } from "@fortawesome/free-regular-svg-icons";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface GoalCardProps {
  goalKey: keyof DailyGoals;
  label: string;
  icon: IconDefinition;
  done: boolean;
  onToggle: (key: keyof DailyGoals) => void;
}

export default function GoalCard({ goalKey, label, icon, done, onToggle }: GoalCardProps) {
  return (
    <button
      onClick={() => onToggle(goalKey)}
      className={`flex items-center gap-3 w-full p-4 rounded-2xl border-2 transition-all duration-200 active:scale-[0.97] ${
        done
          ? "bg-green-50 border-success text-success"
          : "bg-card border-border text-text hover:border-primary/30"
      }`}
    >
      <FontAwesomeIcon icon={icon} className="w-6 h-6 text-primary" />
      <span className="font-bold text-base flex-1 text-left">{label}</span>
      <FontAwesomeIcon
        icon={done ? faCircleCheck : faSquare}
        className={`w-6 h-6 transition-transform duration-300 ${done ? "text-success scale-110" : "text-gray-300"}`}
      />
    </button>
  );
}
