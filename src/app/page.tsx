"use client";
import { useGreeting } from "@/hooks/useGreeting";
import { useGoals } from "@/hooks/useGoals";
import { useMedications } from "@/hooks/useMedications";
import { useProfile } from "@/hooks/useProfile";
import { useMealPlan } from "@/hooks/useMealPlan";
import GreetingBanner from "@/components/GreetingBanner";
import GoalCard from "@/components/GoalCard";
import HealthNugget from "@/components/HealthNugget";
import MedicineStatus from "@/components/MedicineStatus";
import TodaysPlate from "@/components/TodaysPlate";
import Disclaimer from "@/components/Disclaimer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardList, faPersonWalking, faSeedling, faDroplet, faPersonPraying, faPills } from "@fortawesome/free-solid-svg-icons";
import { DailyGoals } from "@/types";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

const goalConfig: { key: keyof DailyGoals; label: string; icon: IconDefinition }[] = [
  { key: "walk", label: "Walk 20 minutes", icon: faPersonWalking },
  { key: "ateWell", label: "Ate healthy today", icon: faSeedling },
  { key: "water", label: "Drank 8 glasses water", icon: faDroplet },
  { key: "stretch", label: "Did stretching", icon: faPersonPraying },
  { key: "medicines", label: "Took all medicines", icon: faPills },
];

export default function HomePage() {
  const { timeOfDay } = useGreeting();
  const { goals, toggleGoal, completedCount, totalCount, loaded: goalsLoaded } = useGoals();
  const { medications, taken, takenCount, loaded: medsLoaded } = useMedications();
  const { bmi } = useProfile();
  const { todaysMeals } = useMealPlan(bmi);

  if (!goalsLoaded || !medsLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-xl font-bold text-text-secondary">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <GreetingBanner />

      <MedicineStatus
        medications={medications}
        taken={taken}
        timeOfDay={timeOfDay}
        takenCount={takenCount}
      />

      <TodaysPlate todaysMeals={todaysMeals} />

      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-extrabold text-lg flex items-center gap-2">
            <FontAwesomeIcon icon={faClipboardList} className="w-5 h-5 text-primary" />
            Today&apos;s Goals
          </h2>
          <span className="text-sm font-bold text-primary">
            {completedCount}/{totalCount}
          </span>
        </div>
        <div className="space-y-2">
          {goalConfig.map((g) => (
            <GoalCard
              key={g.key}
              goalKey={g.key}
              label={g.label}
              icon={g.icon}
              done={goals[g.key]}
              onToggle={toggleGoal}
            />
          ))}
        </div>
      </div>

      <HealthNugget />

      <Disclaimer />
    </div>
  );
}
