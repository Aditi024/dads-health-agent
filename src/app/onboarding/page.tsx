"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/hooks/useProfile";
import { calculateBMI, getBMICategoryForMealPlan } from "@/lib/bmi";
import { mealPlans } from "@/data/mealPlans";
import { BMIResult } from "@/types";
import { Events } from "@/lib/track";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faUtensils,
  faPills,
  faPersonWalking,
  faHandFist,
  faArrowRight,
  faChevronLeft,
  faChartColumn,
  faCheck,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";

type Step = "welcome" | "metrics" | "result";

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, loaded, saveProfile } = useProfile();

  const [step, setStep] = useState<Step>("welcome");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [bmiResult, setBmiResult] = useState<BMIResult | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loaded && profile.onboarded) {
      router.replace("/");
    }
  }, [loaded, profile.onboarded, router]);

  if (!loaded || profile.onboarded) {
    return (
      <div className="flex items-center justify-center min-h-[80vh]">
        <p className="text-xl font-bold text-text-secondary">Loading...</p>
      </div>
    );
  }

  const handleCalculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age, 10);

    if (!w || w < 20 || w > 250) {
      setError("Please enter a valid weight (20–250 kg)");
      return;
    }
    if (!h || h < 100 || h > 250) {
      setError("Please enter a valid height (100–250 cm)");
      return;
    }
    if (!a || a < 30 || a > 120) {
      setError("Please enter a valid age (30–120)");
      return;
    }

    setError("");
    const bmi = calculateBMI(w, h);
    setBmiResult(bmi);

    saveProfile({
      weightKg: w,
      heightCm: h,
      age: a,
      onboarded: false,
    });

    setStep("result");
  };

  const handleComplete = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age, 10);

    saveProfile({
      weightKg: w,
      heightCm: h,
      age: a,
      onboarded: true,
    });

    if (bmiResult) Events.onboardingCompleted(bmiResult.value);
    router.replace("/");
  };

  const planCategory = getBMICategoryForMealPlan(bmiResult);
  const recommendedPlan = mealPlans.find((p) => p.bmiCategory === planCategory) || mealPlans[1];

  const features = [
    { text: "Personalized weekly meal plans", icon: faUtensils },
    { text: "Medicine tracking & reminders", icon: faPills },
    { text: "Gentle workouts & daily goals", icon: faPersonWalking },
    { text: "Motivation & health education", icon: faHandFist },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-center -mt-4">
      {step === "welcome" && (
        <div className="text-center px-2">
          <FontAwesomeIcon icon={faHeart} className="w-14 h-14 text-primary mb-6" />
          <h1 className="text-3xl font-extrabold text-primary mb-3">
            Hitesh&apos;s Health Agent
          </h1>
          <p className="text-lg font-semibold text-text-secondary leading-relaxed mb-2">
            Your daily health companion for
          </p>
          <p className="text-base font-bold text-text leading-relaxed mb-8">
            diabetes remission support, heart health, healthy eating, and daily wellness
          </p>

          <div className="space-y-3 text-left bg-card rounded-2xl p-5 border border-border mb-8">
            {features.map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <FontAwesomeIcon icon={item.icon} className="w-5 h-5 text-primary" />
                <span className="font-bold text-base">{item.text}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setStep("metrics")}
            className="w-full p-5 rounded-2xl font-extrabold text-lg bg-primary text-white active:scale-[0.97] transition-transform flex items-center justify-center gap-2"
          >
            Let&apos;s Get Started
            <FontAwesomeIcon icon={faArrowRight} className="w-5 h-5" />
          </button>

          <p className="text-xs font-semibold text-text-secondary mt-4 leading-relaxed">
            This app is for educational and habit-support only. Not medical advice.
          </p>
        </div>
      )}

      {step === "metrics" && (
        <div className="px-2">
          <h1 className="text-2xl font-extrabold text-text mb-2 flex items-center gap-2">
            <FontAwesomeIcon icon={faChartColumn} className="w-6 h-6 text-primary" />
            Your Health Profile
          </h1>
          <p className="text-base font-semibold text-text-secondary mb-6 leading-relaxed">
            We&apos;ll calculate your BMI and create a personalized meal plan based on your body type.
          </p>

          <div className="space-y-5">
            <div>
              <label className="block font-bold text-base text-text mb-2">
                Weight (kg) *
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="e.g., 75"
                className="w-full border-2 border-border rounded-2xl p-4 font-semibold text-lg text-text bg-bg focus:border-primary focus:outline-none"
                inputMode="decimal"
              />
            </div>

            <div>
              <label className="block font-bold text-base text-text mb-2">
                Height (cm) *
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="e.g., 170"
                className="w-full border-2 border-border rounded-2xl p-4 font-semibold text-lg text-text bg-bg focus:border-primary focus:outline-none"
                inputMode="decimal"
              />
              <p className="text-sm font-semibold text-text-secondary mt-2">
                5&apos;4&quot; = 163cm · 5&apos;6&quot; = 168cm · 5&apos;8&quot; = 173cm · 5&apos;10&quot; = 178cm · 6&apos;0&quot; = 183cm
              </p>
            </div>

            <div>
              <label className="block font-bold text-base text-text mb-2">
                Age (years) *
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g., 65"
                className="w-full border-2 border-border rounded-2xl p-4 font-semibold text-lg text-text bg-bg focus:border-primary focus:outline-none"
                inputMode="numeric"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-3 mt-4">
              <p className="text-sm font-bold text-red-700">{error}</p>
            </div>
          )}

          <button
            onClick={handleCalculate}
            className="w-full p-5 rounded-2xl font-extrabold text-lg bg-primary text-white active:scale-[0.97] transition-transform mt-6 flex items-center justify-center gap-2"
          >
            Calculate My BMI
            <FontAwesomeIcon icon={faArrowRight} className="w-5 h-5" />
          </button>

          <button
            onClick={() => setStep("welcome")}
            className="w-full p-3 font-bold text-base text-text-secondary mt-3 flex items-center justify-center gap-1"
          >
            <FontAwesomeIcon icon={faChevronLeft} className="w-3 h-3" />
            Back
          </button>
        </div>
      )}

      {step === "result" && bmiResult && (
        <div className="px-2">
          <h1 className="text-2xl font-extrabold text-text mb-6 text-center flex items-center justify-center gap-2">
            <FontAwesomeIcon icon={faChartColumn} className="w-6 h-6 text-primary" />
            Your Results
          </h1>

          <div className="bg-card rounded-2xl p-6 border border-border shadow-sm mb-5 text-center">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-3"
              style={{ backgroundColor: `${bmiResult.color}20`, border: `4px solid ${bmiResult.color}` }}
            >
              <span className="text-3xl font-extrabold" style={{ color: bmiResult.color }}>
                {bmiResult.value}
              </span>
            </div>
            <p className="text-xl font-extrabold" style={{ color: bmiResult.color }}>
              BMI: {bmiResult.category}
            </p>
            <p className="text-sm font-semibold text-text-secondary mt-1">
              Weight: {weight} kg · Height: {height} cm · Age: {age} years
            </p>
          </div>

          <div className="bg-primary/10 rounded-2xl p-5 mb-5">
            <h3 className="font-extrabold text-base text-primary mb-2 flex items-center gap-2">
              <FontAwesomeIcon icon={faUtensils} className="w-4 h-4" />
              Your Recommended Plan
            </h3>
            <p className="font-extrabold text-lg text-text mb-1">
              {recommendedPlan.label}
            </p>
            <p className="font-semibold text-sm text-text-secondary leading-relaxed mb-2">
              {recommendedPlan.description}
            </p>
            <p className="font-bold text-sm text-primary">
              Daily target: {recommendedPlan.dailyCalorieTarget}
            </p>
          </div>

          <div className="bg-card rounded-2xl p-5 border border-border mb-5">
            <h3 className="font-extrabold text-base mb-3 flex items-center gap-2">
              <FontAwesomeIcon icon={faCircleCheck} className="w-5 h-5 text-primary" />
              What you&apos;ll get
            </h3>
            <div className="space-y-2">
              {[
                "Full 7-day meal plan with breakfast, lunch, dinner & snacks",
                "Calorie counts for every meal",
                "Indian vegetarian recipes with step-by-step instructions",
                "Foods that are best for your health profile",
              ].map((text) => (
                <div key={text} className="flex items-start gap-2">
                  <FontAwesomeIcon icon={faCheck} className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="font-semibold text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleComplete}
            className="w-full p-5 rounded-2xl font-extrabold text-lg bg-primary text-white active:scale-[0.97] transition-transform flex items-center justify-center gap-2"
          >
            Start My Health Journey
            <FontAwesomeIcon icon={faArrowRight} className="w-5 h-5" />
          </button>

          <button
            onClick={() => setStep("metrics")}
            className="w-full p-3 font-bold text-base text-text-secondary mt-3 flex items-center justify-center gap-1"
          >
            <FontAwesomeIcon icon={faChevronLeft} className="w-3 h-3" />
            Update my details
          </button>
        </div>
      )}
    </div>
  );
}
