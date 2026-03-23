"use client";
import { useState, useEffect, useCallback } from "react";
import { Medication, MedicationTaken } from "@/types";
import { defaultMedications } from "@/data/medications";
import { Events } from "@/lib/track";

const MEDS_KEY = "dha-medications";
const TAKEN_KEY = "dha-meds-taken";

function getTodayKey(): string {
  return new Date().toISOString().split("T")[0];
}

export function useMedications() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [taken, setTaken] = useState<MedicationTaken>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const storedMeds = localStorage.getItem(MEDS_KEY);
    if (storedMeds) {
      setMedications(JSON.parse(storedMeds));
    } else {
      setMedications(defaultMedications);
      localStorage.setItem(MEDS_KEY, JSON.stringify(defaultMedications));
    }

    const todayKey = getTodayKey();
    const storedTaken = localStorage.getItem(`${TAKEN_KEY}-${todayKey}`);
    if (storedTaken) {
      setTaken(JSON.parse(storedTaken));
    }
    setLoaded(true);
  }, []);

  const saveMeds = useCallback((meds: Medication[]) => {
    setMedications(meds);
    localStorage.setItem(MEDS_KEY, JSON.stringify(meds));
  }, []);

  const addMedication = useCallback(
    (med: Medication) => {
      const updated = [...medications, med];
      saveMeds(updated);
      Events.medicineAdded(med.name);
    },
    [medications, saveMeds]
  );

  const updateMedication = useCallback(
    (id: string, updates: Partial<Medication>) => {
      const updated = medications.map((m) =>
        m.id === id ? { ...m, ...updates } : m
      );
      saveMeds(updated);
    },
    [medications, saveMeds]
  );

  const deleteMedication = useCallback(
    (id: string) => {
      const med = medications.find((m) => m.id === id);
      const updated = medications.filter((m) => m.id !== id);
      saveMeds(updated);
      if (med) Events.medicineDeleted(med.name);
    },
    [medications, saveMeds]
  );

  const toggleTaken = useCallback(
    (id: string) => {
      const med = medications.find((m) => m.id === id);
      setTaken((prev) => {
        const newValue = !prev[id];
        const updated = { ...prev, [id]: newValue };
        const todayKey = getTodayKey();
        localStorage.setItem(
          `${TAKEN_KEY}-${todayKey}`,
          JSON.stringify(updated)
        );
        if (med) {
          if (newValue) Events.medicineTaken(med.name);
          else Events.medicineUntaken(med.name);
        }
        return updated;
      });
    },
    [medications]
  );

  const takenCount = Object.values(taken).filter(Boolean).length;

  return {
    medications,
    taken,
    loaded,
    addMedication,
    updateMedication,
    deleteMedication,
    toggleTaken,
    takenCount,
  };
}
