"use client";
import { Medication } from "@/types";

interface MedicationCardProps {
  medication: Medication;
  isTaken: boolean;
  onToggleTaken: (id: string) => void;
  onEdit: (med: Medication) => void;
  onDelete: (id: string) => void;
}

export default function MedicationCard({
  medication,
  isTaken,
  onToggleTaken,
  onEdit,
  onDelete,
}: MedicationCardProps) {
  return (
    <div
      className={`rounded-2xl p-4 border-2 transition-all ${
        isTaken ? "bg-green-50 border-success" : "bg-card border-border"
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggleTaken(medication.id)}
          className="text-3xl mt-1 transition-transform duration-300 active:scale-90 shrink-0"
          aria-label={isTaken ? "Mark as not taken" : "Mark as taken"}
        >
          {isTaken ? "✅" : "⬜"}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className={`font-extrabold text-base ${isTaken ? "text-success" : "text-text"}`}>
            {medication.name}
          </h3>
          <p className="font-semibold text-sm text-text-secondary mt-0.5">
            {medication.dosage} · {medication.timing}
          </p>
          {medication.notes && (
            <p className="text-sm font-semibold text-text-secondary mt-1 italic">
              {medication.notes}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1 shrink-0">
          <button
            onClick={() => onEdit(medication)}
            className="text-sm font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-xl active:scale-95 transition-transform"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(medication.id)}
            className="text-sm font-bold text-danger bg-danger/10 px-3 py-1.5 rounded-xl active:scale-95 transition-transform"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
