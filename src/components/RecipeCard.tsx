import Link from "next/link";
import { Recipe } from "@/types";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/recipes/${recipe.id}`}>
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow active:scale-[0.98]">
        <div className="flex items-start gap-3">
          <span className="text-3xl">{recipe.emoji}</span>
          <div className="flex-1 min-w-0">
            <h3 className="font-extrabold text-base text-text">{recipe.title}</h3>
            <p className="font-semibold text-sm text-text-secondary mt-0.5">
              {recipe.mealType} · {recipe.prepTime}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {recipe.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-bold px-2 py-0.5 rounded-lg bg-primary/10 text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <span className="text-text-secondary text-lg">›</span>
        </div>
      </div>
    </Link>
  );
}
