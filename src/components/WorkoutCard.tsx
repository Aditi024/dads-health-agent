import Link from "next/link";
import { Workout } from "@/types";

interface WorkoutCardProps {
  workout: Workout;
}

export default function WorkoutCard({ workout }: WorkoutCardProps) {
  return (
    <Link href={`/workouts/${workout.id}`}>
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow active:scale-[0.98]">
        <div className="flex items-start gap-3">
          <span className="text-3xl">{workout.emoji}</span>
          <div className="flex-1">
            <h3 className="font-extrabold text-base text-text">{workout.title}</h3>
            <p className="font-semibold text-sm text-text-secondary mt-0.5">
              {workout.duration} · {workout.difficulty}
            </p>
          </div>
          <span className="text-text-secondary text-lg">›</span>
        </div>
      </div>
    </Link>
  );
}
