"use client";
import { use, useEffect } from "react";
import { recipes } from "@/data/recipes";
import { notFound } from "next/navigation";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faListCheck, faUtensils, faHeart } from "@fortawesome/free-solid-svg-icons";
import { Events } from "@/lib/track";

interface RecipeDetailProps {
  params: Promise<{ id: string }>;
}

export default function RecipeDetailPage({ params }: RecipeDetailProps) {
  const { id } = use(params);
  const recipe = recipes.find((r) => r.id === id);

  useEffect(() => {
    if (recipe) Events.recipeViewed(recipe.title);
  }, [recipe]);

  if (!recipe) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/recipes"
        className="inline-flex items-center gap-1 text-primary font-bold text-sm mb-4"
      >
        <FontAwesomeIcon icon={faChevronLeft} className="w-3 h-3" />
        Back to Recipes
      </Link>

      <div className="mb-4">
        <span className="text-4xl">{recipe.emoji}</span>
        <h1 className="text-2xl font-extrabold mt-2">{recipe.title}</h1>
        <p className="font-semibold text-text-secondary mt-1">
          {recipe.mealType} · {recipe.prepTime} · {recipe.calories} kcal per {recipe.servingSize}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {recipe.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-bold px-2 py-1 rounded-lg bg-primary/10 text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-2xl p-5 border border-border mb-4">
        <h2 className="font-extrabold text-base mb-3 flex items-center gap-2">
          <FontAwesomeIcon icon={faListCheck} className="w-4 h-4 text-primary" />
          Ingredients
        </h2>
        <ul className="space-y-2">
          {recipe.ingredients.map((ing, i) => (
            <li key={i} className="flex items-start gap-2 font-semibold text-sm">
              <span className="text-primary mt-0.5">•</span>
              <span>{ing}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-card rounded-2xl p-5 border border-border mb-4">
        <h2 className="font-extrabold text-base mb-3 flex items-center gap-2">
          <FontAwesomeIcon icon={faUtensils} className="w-4 h-4 text-primary" />
          How to Make
        </h2>
        <ol className="space-y-3">
          {recipe.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-3 font-semibold text-sm">
              <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-green-50 rounded-2xl p-5 border border-green-200">
        <h2 className="font-extrabold text-base text-primary mb-2 flex items-center gap-2">
          <FontAwesomeIcon icon={faHeart} className="w-4 h-4" />
          Why This Is Good for You
        </h2>
        <p className="font-semibold text-sm text-green-900 leading-relaxed">
          {recipe.whyGood}
        </p>
      </div>
    </div>
  );
}
