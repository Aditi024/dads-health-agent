import { WeeklyMealPlan } from "@/types";

export const mealPlans: WeeklyMealPlan[] = [
  {
    id: "plan-overweight",
    bmiCategory: "Overweight",
    label: "Heart-Healthy Weight Management",
    description:
      "High-fiber, protein-rich meals to support healthy weight and blood sugar management.",
    days: [
      { day: "Monday", breakfast: "moong-dal-chilla", lunch: "dal-palak", dinner: "karela-sabzi" },
      { day: "Tuesday", breakfast: "oats-upma", lunch: "daliya-khichdi", dinner: "palak-paneer" },
      { day: "Wednesday", breakfast: "besan-chilla", lunch: "curd-rice", dinner: "mixed-dal" },
      { day: "Thursday", breakfast: "methi-thepla", lunch: "dal-palak", dinner: "karela-sabzi" },
      { day: "Friday", breakfast: "moong-dal-chilla", lunch: "daliya-khichdi", dinner: "paneer-bhurji" },
      { day: "Saturday", breakfast: "oats-upma", lunch: "lauki-raita", dinner: "mixed-dal" },
      { day: "Sunday", breakfast: "besan-chilla", lunch: "curd-rice", dinner: "palak-paneer" },
    ],
  },
  {
    id: "plan-normal",
    bmiCategory: "Normal",
    label: "Balanced Wellness Plan",
    description:
      "A balanced mix of protein, fiber, and healthy fats to maintain your good health.",
    days: [
      { day: "Monday", breakfast: "vegetable-poha", lunch: "dal-palak", dinner: "paneer-bhurji" },
      { day: "Tuesday", breakfast: "methi-thepla", lunch: "daliya-khichdi", dinner: "palak-paneer" },
      { day: "Wednesday", breakfast: "moong-dal-chilla", lunch: "curd-rice", dinner: "mixed-dal" },
      { day: "Thursday", breakfast: "oats-upma", lunch: "lauki-raita", dinner: "karela-sabzi" },
      { day: "Friday", breakfast: "besan-chilla", lunch: "dal-palak", dinner: "paneer-bhurji" },
      { day: "Saturday", breakfast: "vegetable-poha", lunch: "daliya-khichdi", dinner: "palak-paneer" },
      { day: "Sunday", breakfast: "methi-thepla", lunch: "curd-rice", dinner: "mixed-dal" },
    ],
  },
  {
    id: "plan-underweight",
    bmiCategory: "Underweight",
    label: "Nourishing Strength Plan",
    description:
      "Nutrient-dense meals with extra protein and healthy fats to build strength.",
    days: [
      { day: "Monday", breakfast: "methi-thepla", lunch: "daliya-khichdi", dinner: "palak-paneer" },
      { day: "Tuesday", breakfast: "vegetable-poha", lunch: "dal-palak", dinner: "paneer-bhurji" },
      { day: "Wednesday", breakfast: "besan-chilla", lunch: "curd-rice", dinner: "mixed-dal" },
      { day: "Thursday", breakfast: "moong-dal-chilla", lunch: "daliya-khichdi", dinner: "palak-paneer" },
      { day: "Friday", breakfast: "methi-thepla", lunch: "dal-palak", dinner: "paneer-bhurji" },
      { day: "Saturday", breakfast: "oats-upma", lunch: "lauki-raita", dinner: "mixed-dal" },
      { day: "Sunday", breakfast: "vegetable-poha", lunch: "curd-rice", dinner: "palak-paneer" },
    ],
  },
];
