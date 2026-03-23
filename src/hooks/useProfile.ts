"use client";
import { useState, useEffect, useCallback } from "react";
import { UserProfile, BMIResult } from "@/types";
import { calculateBMI } from "@/lib/bmi";

const PROFILE_KEY = "dha-profile";

const defaultProfile: UserProfile = {
  weightKg: null,
  heightCm: null,
  age: null,
  onboarded: false,
};

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [bmi, setBmi] = useState<BMIResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(PROFILE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      const merged: UserProfile = { ...defaultProfile, ...parsed };
      setProfile(merged);
      if (merged.weightKg && merged.heightCm) {
        setBmi(calculateBMI(merged.weightKg, merged.heightCm));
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
