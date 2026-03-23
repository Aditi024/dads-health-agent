"use client";
import { useGreeting } from "@/hooks/useGreeting";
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
  const motivation = getDailyMotivation();

  return (
    <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-5 text-white mb-5">
      <h1 className="text-2xl font-extrabold mb-3">
        {emoji} {greeting}
      </h1>
      <p className="text-base font-semibold leading-relaxed opacity-95">
        &ldquo;{motivation}&rdquo;
      </p>
    </div>
  );
}
