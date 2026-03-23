"use client";
import Link from "next/link";
import { Medication, MedicationTaken } from "@/types";
import { TimeOfDay } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPills, faCircleCheck, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { faSquare } from "@fortawesome/free-regular-svg-icons";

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
          <h3 className="font-extrabold text-base flex items-center gap-2">
            <FontAwesomeIcon icon={faPills} className="w-5 h-5 text-primary" />
            {relevantTiming} Medicines
          </h3>
          <span className="font-bold text-sm text-text-secondary">
            {takenCount}/{medications.length} taken today
          </span>
        </div>
        <div className="space-y-1">
          {relevantMeds.map((med) => (
            <div key={med.id} className="flex items-center gap-2">
              <FontAwesomeIcon
                icon={taken[med.id] ? faCircleCheck : faSquare}
                className={`w-4 h-4 ${taken[med.id] ? "text-success" : "text-gray-300"}`}
              />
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
        <p className="text-xs font-bold text-primary mt-2 flex items-center gap-1">
          Tap to manage medicines
          <FontAwesomeIcon icon={faChevronRight} className="w-3 h-3" />
        </p>
      </div>
    </Link>
  );
}
