"use client";
import { useGreeting } from "@/hooks/useGreeting";
import { useStreak } from "@/hooks/useStreak";
import { motivationalLines } from "@/data/motivations";

function getDailyMotivation(): string {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return motivationalLines[dayOfYear % motivationalLines.length];
}

export default function GreetingBanner() {
  const { greeting, emoji } = useGreeting();
  const { streak, isReturning } = useStreak();
  const motivation = getDailyMotivation();

  return (
    <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-5 text-white mb-5">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-extrabold">
          {emoji} {greeting}
        </h1>
      </div>

      {streak > 0 && (
        <div className="bg-white/20 rounded-xl px-3 py-2 mb-3 inline-block">
          <span className="font-bold text-sm">
            {isReturning
              ? "🌟 Welcome back, Papa!"
              : `🔥 ${streak} day${streak > 1 ? "s" : ""} strong!`}
          </span>
        </div>
      )}

      <p className="text-base font-semibold leading-relaxed opacity-95">
        &ldquo;{motivation}&rdquo;
      </p>
    </div>
  );
}
