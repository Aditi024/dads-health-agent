"use client";
import { useStreak } from "@/hooks/useStreak";
import { motivationalLines } from "@/data/motivations";
import PageHeader from "@/components/PageHeader";

function getDailyIndex(): number {
  const today = new Date();
  return Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  ) % motivationalLines.length;
}

export default function MotivationPage() {
  const { streak, isReturning } = useStreak();
  const todayIndex = getDailyIndex();

  return (
    <div>
      <PageHeader
        title="Stay Motivated"
        emoji="💪"
        subtitle="Every day is a new chance to take care of yourself"
      />

      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-6 text-white mb-6 text-center">
        <p className="text-4xl font-extrabold mb-2">
          {isReturning ? "🌟" : "🔥"} {streak}
        </p>
        <p className="font-bold text-lg">
          {isReturning
            ? "Welcome back, Papa! Let's start again."
            : `Day${streak > 1 ? "s" : ""} of healthy living!`}
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-6 text-center">
        <p className="text-sm font-bold text-amber-700 mb-2">
          ✨ Today&apos;s Message for You
        </p>
        <p className="text-lg font-extrabold text-amber-900 leading-relaxed">
          &ldquo;{motivationalLines[todayIndex]}&rdquo;
        </p>
      </div>

      <h2 className="font-extrabold text-base mb-4">All Motivational Messages</h2>
      <div className="space-y-3">
        {motivationalLines.map((line, i) => (
          <div
            key={i}
            className={`rounded-2xl p-4 border ${
              i === todayIndex
                ? "bg-primary/10 border-primary"
                : "bg-card border-border"
            }`}
          >
            <p className="font-semibold text-sm leading-relaxed">
              {i === todayIndex && (
                <span className="text-xs font-bold text-primary mr-2">TODAY</span>
              )}
              &ldquo;{line}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
