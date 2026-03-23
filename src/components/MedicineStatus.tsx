"use client";
import Link from "next/link";
import { Medication, MedicationTaken } from "@/types";
import { TimeOfDay } from "@/types";

interface MedicineStatusProps {
  medications: Medication[];
  taken: MedicationTaken;
  timeOfDay: TimeOfDay;
  takenCount: number;
}

const timingMap: Record<TimeOfDay, string> = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Night",
};

export default function MedicineStatus({
  medications,
  taken,
  timeOfDay,
  takenCount,
}: MedicineStatusProps) {
  const relevantTiming = timingMap[timeOfDay];
  const relevantMeds = medications.filter((m) => m.timing === relevantTiming);
  const allRelevantTaken = relevantMeds.every((m) => taken[m.id]);

  return (
    <Link href="/medications" className="block">
      <div className={`rounded-2xl p-4 border-2 mb-5 transition-colors ${
        allRelevantTaken && relevantMeds.length > 0
          ? "bg-green-50 border-success"
          : "bg-orange-50 border-accent"
      }`}>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-extrabold text-base">
            💊 {relevantTiming} Medicines
          </h3>
          <span className="font-bold text-sm text-text-secondary">
            {takenCount}/{medications.length} taken today
          </span>
        </div>
        <div className="space-y-1">
          {relevantMeds.map((med) => (
            <div key={med.id} className="flex items-center gap-2">
              <span>{taken[med.id] ? "✅" : "⬜"}</span>
              <span className={`font-semibold text-sm ${taken[med.id] ? "text-success" : "text-text"}`}>
                {med.name}
              </span>
            </div>
          ))}
          {relevantMeds.length === 0 && (
            <p className="text-sm font-semibold text-text-secondary">
              No {relevantTiming.toLowerCase()} medicines scheduled.
            </p>
          )}
        </div>
        <p className="text-xs font-bold text-primary mt-2">
          Tap to manage medicines →
        </p>
      </div>
    </Link>
  );
}
