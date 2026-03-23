"use client";
import { useState } from "react";
import { foods } from "@/data/foods";
import PageHeader from "@/components/PageHeader";
import FoodCard from "@/components/FoodCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLeaf, faCircleCheck, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

export default function FoodsPage() {
  const [tab, setTab] = useState<"recommended" | "limit">("recommended");

  const recommended = foods.filter((f) => f.type === "recommended");
  const limit = foods.filter((f) => f.type === "limit");
  const current = tab === "recommended" ? recommended : limit;

  return (
    <div>
      <PageHeader
        title="Food Guide"
        faIcon={faLeaf}
        subtitle="Know what helps your body and what to reduce"
      />

      <div className="flex gap-2 mb-5">
        <button
          onClick={() => setTab("recommended")}
          className={`flex-1 p-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 ${
            tab === "recommended"
              ? "bg-primary text-white"
              : "bg-card border-2 border-border text-text"
          }`}
        >
          <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4" />
          Recommended
        </button>
        <button
          onClick={() => setTab("limit")}
          className={`flex-1 p-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 ${
            tab === "limit"
              ? "bg-orange-500 text-white"
              : "bg-card border-2 border-border text-text"
          }`}
        >
          <FontAwesomeIcon icon={faTriangleExclamation} className="w-4 h-4" />
          Foods to Limit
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
