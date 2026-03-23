import { Medication } from "@/types";

export const defaultMedications: Medication[] = [
  {
    id: "med-1",
    name: "Bisoprolol 2.5",
    dosage: "2.5 mg",
    timing: "Morning",
    notes: "Take with water before breakfast",
  },
  {
    id: "med-2",
    name: "Reclimet-XR Tablet 60/500",
    dosage: "60/500 mg",
    timing: "Morning",
    notes: "Take with breakfast",
  },
  {
    id: "med-3",
    name: "Sitacip M 50mg",
    dosage: "50 mg",
    timing: "Morning",
    notes: "Take after breakfast",
  },
  {
    id: "med-4",
    name: "Zincovit Tablet",
    dosage: "1 tablet",
    timing: "Afternoon",
    notes: "Take after lunch",
  },
  {
    id: "med-5",
    name: "Stator Gold 20mg/75mg",
    dosage: "20/75 mg",
    timing: "Night",
    notes: "Take after dinner",
  },
  {
    id: "med-6",
    name: "Ecosprin Gold 20 Capsule",
    dosage: "20 mg",
    timing: "Night",
    notes: "Take after dinner",
  },
];
