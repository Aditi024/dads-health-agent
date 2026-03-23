import { BMIResult } from "@/types";

export function calculateBMI(weightKg: number, heightCm: number): BMIResult {
  const heightM = heightCm / 100;
  const value = Math.round((weightKg / (heightM * heightM)) * 10) / 10;

  if (value < 18.5) {
    return { value, category: "Underweight", color: "#3B82F6" };
  } else if (value < 25) {
    return { value, category: "Normal", color: "#16A34A" };
  } else if (value < 30) {
    return { value, category: "Overweight", color: "#F59E0B" };
  } else {
    return { value, category: "Obese", color: "#EF4444" };
  }
}

export function getBMICategoryForMealPlan(
  bmi: BMIResult | null
): "Overweight" | "Normal" | "Underweight" {
  if (!bmi) return "Normal";
  if (bmi.category === "Obese" || bmi.category === "Overweight")
    return "Overweight";
  if (bmi.category === "Underweight") return "Underweight";
  return "Normal";
}
