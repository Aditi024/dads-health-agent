"use client";
import { useState } from "react";
import { foods } from "@/data/foods";
import PageHeader from "@/components/PageHeader";
import FoodCard from "@/components/FoodCard";

export default function FoodsPage() {
  const [tab, setTab] = useState<"recommended" | "limit">("recommended");

  const recommended = foods.filter((f) => f.type === "recommended");
  const limit = foods.filter((f) => f.type === "limit");
  const current = tab === "recommended" ? recommended : limit;

  return (
    <div>
      <PageHeader
        title="Food Guide"
        emoji="🥗"
        subtitle="Know what helps your body and what to reduce"
      />

      <div className="flex gap-2 mb-5">
        <button
          onClick={() => setTab("recommended")}
          className={`flex-1 p-3 rounded-xl font-bold text-sm transition-colors ${
            tab === "recommended"
              ? "bg-primary text-white"
              : "bg-card border-2 border-border text-text"
          }`}
        >
          ✅ Recommended
        </button>
        <button
          onClick={() => setTab("limit")}
          className={`flex-1 p-3 rounded-xl font-bold text-sm transition-colors ${
            tab === "limit"
              ? "bg-orange-500 text-white"
              : "bg-card border-2 border-border text-text"
          }`}
        >
          ⚠️ Foods to Limit
        </button>
      </div>

      {tab === "limit" && (
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-4">
          <p className="text-sm font-semibold text-orange-800">
            These foods are not &ldquo;banned&rdquo; — just try to have them less often.
            Small changes add up over time. Be kind to yourself.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {current.map((food, i) => (
          <FoodCard key={i} food={food} />
        ))}
      </div>
    </div>
  );
}
