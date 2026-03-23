import { BMIResult } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartColumn } from "@fortawesome/free-solid-svg-icons";

interface BMICardProps {
  bmi: BMIResult;
}

export default function BMICard({ bmi }: BMICardProps) {
  return (
    <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
      <h3 className="font-extrabold text-base mb-3 flex items-center gap-2">
        <FontAwesomeIcon icon={faChartColumn} className="w-5 h-5 text-primary" />
        Your BMI
      </h3>
      <div className="flex items-center gap-4">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${bmi.color}20`, border: `3px solid ${bmi.color}` }}
        >
          <span className="text-2xl font-extrabold" style={{ color: bmi.color }}>
            {bmi.value}
          </span>
        </div>
        <div>
          <p className="font-extrabold text-lg" style={{ color: bmi.color }}>
            {bmi.category}
          </p>
          <p className="font-semibold text-sm text-text-secondary">
            {bmi.category === "Normal"
              ? "Great! You're in a healthy range."
              : bmi.category === "Underweight"
              ? "Talk to your doctor about nutrition."
              : "Your meal plan is adjusted to help."}
          </p>
        </div>
      </div>
    </div>
  );
}
