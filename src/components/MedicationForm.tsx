"use client";
import { useState, useEffect } from "react";
import { Medication } from "@/types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";

export default function MedicationForm({ medication, onSave, onCancel }: {
  medication?: Medication | null;
  onSave: (med: Medication) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState("");
  const [dosage, setDosage] = useState("");
  const [timing, setTiming] = useState<"Morning" | "Afternoon" | "Night">("Morning");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (medication) {
      setName(medication.name);
      setDosage(medication.dosage);
      setTiming(medication.timing);
      setNotes(medication.notes);
    }
  }, [medication]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      id: medication?.id || `med-${Date.now()}`,
      name: name.trim(),
      dosage: dosage.trim(),
      timing,
      notes: notes.trim(),
    });
  };

  const timingOptions = [
    { value: "Morning" as const, label: "Morning", icon: faSun, iconClass: "text-amber-500" },
    { value: "Afternoon" as const, label: "Afternoon", icon: faSun, iconClass: "text-orange-500" },
    { value: "Night" as const, label: "Night", icon: faMoon, iconClass: "text-indigo-500" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end justify-center">
      <div className="bg-card w-full max-w-lg rounded-t-3xl p-6 animate-slide-up" style={{ paddingBottom: "env(safe-area-inset-bottom, 24px)" }}>
        <h2 className="text-xl font-extrabold mb-5">
          {medication ? "Edit Medicine" : "Add New Medicine"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-bold text-sm text-text-secondary mb-1">
              Medicine Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Metformin 500mg"
              className="w-full border-2 border-border rounded-xl p-3 font-semibold text-text bg-bg focus:border-primary focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-sm text-text-secondary mb-1">
              Dosage
            </label>
            <input
              type="text"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              placeholder="e.g., 500 mg"
              className="w-full border-2 border-border rounded-xl p-3 font-semibold text-text bg-bg focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-sm text-text-secondary mb-1">
              Timing
            </label>
            <div className="grid grid-cols-3 gap-2">
              {timingOptions.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setTiming(t.value)}
                  className={`p-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-1.5 ${
                    timing === t.value
                      ? "bg-primary text-white"
                      : "bg-bg border-2 border-border text-text"
                  }`}
                >
                  <FontAwesomeIcon icon={t.icon} className={`w-4 h-4 ${timing === t.value ? "text-white" : t.iconClass}`} />
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold text-sm text-text-secondary mb-1">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Take after meals"
              rows={2}
              className="w-full border-2 border-border rounded-xl p-3 font-semibold text-text bg-bg focus:border-primary focus:outline-none resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 p-4 rounded-xl font-bold text-base border-2 border-border text-text-secondary active:scale-[0.97] transition-transform"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 p-4 rounded-xl font-bold text-base bg-primary text-white active:scale-[0.97] transition-transform"
            >
              {medication ? "Save Changes" : "Add Medicine"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
