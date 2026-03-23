"use client";
import { useState, useEffect, useCallback } from "react";
import { UserProfile, BMIResult } from "@/types";
import { calculateBMI } from "@/lib/bmi";

const PROFILE_KEY = "dha-profile";

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile>({
    weightKg: null,
    heightCm: null,
  });
  const [bmi, setBmi] = useState<BMIResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(PROFILE_KEY);
    if (stored) {
      const parsed: UserProfile = JSON.parse(stored);
      setProfile(parsed);
      if (parsed.weightKg && parsed.heightCm) {
        setBmi(calculateBMI(parsed.weightKg, parsed.heightCm));
      }
    }
    setLoaded(true);
  }, []);

  const saveProfile = useCallback((updated: UserProfile) => {
    setProfile(updated);
    localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
    if (updated.weightKg && updated.heightCm) {
      setBmi(calculateBMI(updated.weightKg, updated.heightCm));
    } else {
      setBmi(null);
    }
  }, []);

  return { profile, bmi, loaded, saveProfile };
}
