import { Food } from "@/types";

interface FoodCardProps {
  food: Food;
}

export default function FoodCard({ food }: FoodCardProps) {
  const isLimit = food.type === "limit";

  return (
    <div
      className={`rounded-2xl p-4 border ${
        isLimit
          ? "bg-orange-50 border-orange-200"
          : "bg-green-50 border-green-200"
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl">{food.emoji}</span>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-extrabold text-base text-text">{food.name}</h3>
            <span
              className={`text-xs font-bold px-2 py-0.5 rounded-lg ${
                isLimit
                  ? "bg-orange-200 text-orange-800"
                  : "bg-green-200 text-green-800"
              }`}
            >
              {food.category}
            </span>
          </div>
          <p
            className={`font-semibold text-sm mt-1 leading-relaxed ${
              isLimit ? "text-orange-900" : "text-green-900"
            }`}
          >
            {food.why}
          </p>
        </div>
      </div>
    </div>
  );
}
