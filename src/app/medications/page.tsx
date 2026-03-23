"use client";
import { useState } from "react";
import { useMedications } from "@/hooks/useMedications";
import { Medication } from "@/types";
import PageHeader from "@/components/PageHeader";
import MedicationCard from "@/components/MedicationCard";
import MedicationForm from "@/components/MedicationForm";
import Disclaimer from "@/components/Disclaimer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPills, faPlus, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

export default function MedicationsPage() {
  const {
    medications,
    taken,
    loaded,
    addMedication,
    updateMedication,
    deleteMedication,
    toggleTaken,
    takenCount,
  } = useMedications();

  const [showForm, setShowForm] = useState(false);
  const [editingMed, setEditingMed] = useState<Medication | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-xl font-bold text-text-secondary">Loading...</p>
      </div>
    );
  }

  const morningMeds = medications.filter((m) => m.timing === "Morning");
  const afternoonMeds = medications.filter((m) => m.timing === "Afternoon");
  const nightMeds = medications.filter((m) => m.timing === "Night");

  const groups = [
    { label: "Morning", meds: morningMeds },
    { label: "Afternoon", meds: afternoonMeds },
    { label: "Night", meds: nightMeds },
  ];

  const handleSave = (med: Medication) => {
    if (editingMed) {
      updateMedication(med.id, med);
    } else {
      addMedication(med);
    }
    setShowForm(false);
    setEditingMed(null);
  };

  const handleEdit = (med: Medication) => {
    setEditingMed(med);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirmDelete === id) {
      deleteMedication(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  const progressPercent = medications.length > 0 ? Math.round((takenCount / medications.length) * 100) : 0;

  return (
    <div>
      <PageHeader
        title="My Medicines"
        faIcon={faPills}
        subtitle={`${takenCount} of ${medications.length} taken today`}
      />

      <div className="bg-primary/10 rounded-2xl p-4 mb-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-extrabold text-primary text-lg">
              {takenCount}/{medications.length}
            </p>
            <p className="font-semibold text-sm text-primary">
              medicines taken today
            </p>
          </div>
          <div className="relative w-16 h-16">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#2E7D32"
                strokeWidth="3"
                strokeDasharray={`${medications.length > 0 ? (takenCount / medications.length) * 100 : 0}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-primary">
              {progressPercent}%
            </span>
          </div>
        </div>
      </div>

      {groups.map(
        (group) =>
          group.meds.length > 0 && (
            <div key={group.label} className="mb-5">
              <h2 className="font-extrabold text-base mb-3">{group.label}</h2>
              <div className="space-y-3">
                {group.meds.map((med) => (
                  <MedicationCard
                    key={med.id}
                    medication={med}
                    isTaken={!!taken[med.id]}
                    onToggleTaken={toggleTaken}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          )
      )}

      {confirmDelete && (
        <div className="fixed bottom-24 left-4 right-4 bg-danger text-white p-4 rounded-2xl text-center font-bold z-40 max-w-lg mx-auto shadow-lg">
          Tap delete again to confirm removal
        </div>
      )}

      <button
        onClick={() => {
          setEditingMed(null);
          setShowForm(true);
        }}
        className="w-full p-4 rounded-2xl font-extrabold text-base bg-primary text-white active:scale-[0.97] transition-transform mt-4 flex items-center justify-center gap-2"
      >
        <FontAwesomeIcon icon={faPlus} className="w-5 h-5" />
        Add New Medicine
      </button>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mt-4">
        <p className="text-sm font-semibold text-amber-800 flex items-start gap-2">
          <FontAwesomeIcon icon={faTriangleExclamation} className="w-4 h-4 mt-0.5 shrink-0" />
          This is a tracking tool only. Never change or stop any medicine without your doctor&apos;s advice.
        </p>
      </div>

      <Disclaimer />

      {showForm && (
        <MedicationForm
          medication={editingMed}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingMed(null);
          }}
        />
      )}
    </div>
  );
}
