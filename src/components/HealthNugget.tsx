"use client";
import { healthNuggets } from "@/data/healthNuggets";

function getDailyNugget() {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return healthNuggets[dayOfYear % healthNuggets.length];
}

export default function HealthNugget() {
  const nugget = getDailyNugget();

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-5">
      <p className="text-sm font-bold text-blue-700 mb-1">💡 Did You Know?</p>
      <p className="text-base font-semibold text-blue-900 leading-relaxed">
        {nugget.text}
      </p>
    </div>
  );
}
