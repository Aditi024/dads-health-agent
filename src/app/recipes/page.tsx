import { recipes } from "@/data/recipes";
import PageHeader from "@/components/PageHeader";
import RecipeCard from "@/components/RecipeCard";
import { faUtensils } from "@fortawesome/free-solid-svg-icons";

export default function RecipesPage() {
  const breakfast = recipes.filter((r) => r.mealType === "Breakfast");
  const lunch = recipes.filter((r) => r.mealType === "Lunch");
  const dinner = recipes.filter((r) => r.mealType === "Dinner");
  const snack = recipes.filter((r) => r.mealType === "Snack");

  const groups = [
    { label: "Breakfast", items: breakfast },
    { label: "Lunch", items: lunch },
    { label: "Dinner", items: dinner },
    { label: "Snack", items: snack },
  ];

  return (
    <div>
      <PageHeader
        title="Healthy Recipes"
        faIcon={faUtensils}
        subtitle="Indian vegetarian recipes for your health"
      />

      {groups.map(
        (group) =>
          group.items.length > 0 && (
            <div key={group.label} className="mb-6">
              <h2 className="font-extrabold text-base mb-3">{group.label}</h2>
              <div className="space-y-3">
                {group.items.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          )
      )}
    </div>
  );
}
