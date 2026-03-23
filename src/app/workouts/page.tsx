import { workouts } from "@/data/workouts";
import PageHeader from "@/components/PageHeader";
import WorkoutCard from "@/components/WorkoutCard";
import { faDumbbell } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from "@fortawesome/free-solid-svg-icons";

export default function WorkoutsPage() {
  return (
    <div>
      <PageHeader
        title="Gentle Workouts"
        faIcon={faDumbbell}
        subtitle="Safe, simple exercises for daily strength and health"
      />

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-5">
        <p className="text-sm font-semibold text-blue-800 flex items-start gap-2">
          <FontAwesomeIcon icon={faLightbulb} className="w-4 h-4 mt-0.5 shrink-0 text-blue-600" />
          <span><strong>Tip:</strong> Start with just 5-10 minutes a day. You can always do more later. Consistency matters more than intensity.</span>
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
