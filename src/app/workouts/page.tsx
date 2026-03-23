import { workouts } from "@/data/workouts";
import PageHeader from "@/components/PageHeader";
import WorkoutCard from "@/components/WorkoutCard";

export default function WorkoutsPage() {
  return (
    <div>
      <PageHeader
        title="Gentle Workouts"
        emoji="🏋️"
        subtitle="Safe, simple exercises for daily strength and health"
      />

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-5">
        <p className="text-sm font-semibold text-blue-800">
          💡 <strong>Tip:</strong> Start with just 5-10 minutes a day. You can always do more later. Consistency matters more than intensity.
        </p>
      </div>

      <div className="space-y-3">
        {workouts.map((workout) => (
          <WorkoutCard key={workout.id} workout={workout} />
        ))}
      </div>
    </div>
  );
}
