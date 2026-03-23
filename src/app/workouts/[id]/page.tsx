import { workouts } from "@/data/workouts";
import { notFound } from "next/navigation";
import Link from "next/link";

interface WorkoutDetailProps {
  params: Promise<{ id: string }>;
}

export default async function WorkoutDetailPage({ params }: WorkoutDetailProps) {
  const { id } = await params;
  const workout = workouts.find((w) => w.id === id);

  if (!workout) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/workouts"
        className="inline-flex items-center gap-1 text-primary font-bold text-sm mb-4"
      >
        ← Back to Workouts
      </Link>

      <div className="mb-4">
        <span className="text-4xl">{workout.emoji}</span>
        <h1 className="text-2xl font-extrabold mt-2">{workout.title}</h1>
        <p className="font-semibold text-text-secondary mt-1">
          {workout.duration} · {workout.difficulty}
        </p>
      </div>

      <div className="bg-card rounded-2xl p-5 border border-border mb-4">
        <h2 className="font-extrabold text-base mb-3">📋 Steps</h2>
        <ol className="space-y-3">
          {workout.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-3 font-semibold text-sm">
              <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-green-50 rounded-2xl p-5 border border-green-200 mb-4">
        <h2 className="font-extrabold text-base text-primary mb-2">
          💚 How This Helps
        </h2>
        <p className="font-semibold text-sm text-green-900 leading-relaxed">
          {workout.benefit}
        </p>
      </div>

      <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200">
        <h2 className="font-extrabold text-base text-amber-800 mb-2">
          ⚠️ Safety Note
        </h2>
        <p className="font-semibold text-sm text-amber-900 leading-relaxed">
          {workout.safetyNote}
        </p>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return workouts.map((workout) => ({ id: workout.id }));
}
