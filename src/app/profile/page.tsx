"use client";
import { useState, useEffect } from "react";
import { useProfile } from "@/hooks/useProfile";
import { useNotification } from "@/hooks/useNotification";
import PageHeader from "@/components/PageHeader";
import BMICard from "@/components/BMICard";

export default function ProfilePage() {
  const { profile, bmi, loaded, saveProfile } = useProfile();
  const { permission, supported, requestPermission } = useNotification();

  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (loaded) {
      setWeight(profile.weightKg?.toString() || "");
      setHeight(profile.heightCm?.toString() || "");
    }
  }, [loaded, profile]);

  const handleSave = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    saveProfile({
      weightKg: isNaN(w) ? null : w,
      heightCm: isNaN(h) ? null : h,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-xl font-bold text-text-secondary">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="My Profile"
        emoji="👤"
        subtitle="Your health details help personalize your meal plan"
      />

      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm mb-5">
        <div className="space-y-4">
          <div>
            <label className="block font-bold text-sm text-text-secondary mb-1">
              Weight (kg)
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g., 75"
              className="w-full border-2 border-border rounded-xl p-3 font-semibold text-text bg-bg focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-sm text-text-secondary mb-1">
              Height (cm)
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="e.g., 170"
              className="w-full border-2 border-border rounded-xl p-3 font-semibold text-text bg-bg focus:border-primary focus:outline-none"
            />
            <p className="text-xs font-semibold text-text-secondary mt-1">
              5&apos;4&quot; = 163 cm · 5&apos;6&quot; = 168 cm · 5&apos;8&quot; = 173 cm · 5&apos;10&quot; = 178 cm · 6&apos;0&quot; = 183 cm
            </p>
          </div>

          <button
            onClick={handleSave}
            className={`w-full p-4 rounded-xl font-extrabold text-base transition-all active:scale-[0.97] ${
              saved
                ? "bg-success text-white"
                : "bg-primary text-white"
            }`}
          >
            {saved ? "✅ Saved!" : "Save Profile"}
          </button>
        </div>
      </div>

      {bmi && <BMICard bmi={bmi} />}

      {supported && (
        <div className="bg-card rounded-2xl p-5 border border-border shadow-sm mt-5">
          <h3 className="font-extrabold text-base mb-2">🔔 Morning Reminder</h3>
          <p className="font-semibold text-sm text-text-secondary mb-3">
            Get a gentle reminder at 8 AM to take your morning medicines.
          </p>
          {permission === "granted" ? (
            <p className="font-bold text-sm text-success">
              ✅ Notifications are enabled
            </p>
          ) : permission === "denied" ? (
            <p className="font-bold text-sm text-danger">
              ❌ Notifications blocked. Enable in your browser settings.
            </p>
          ) : (
            <button
              onClick={requestPermission}
              className="w-full p-4 rounded-xl font-bold text-base bg-accent text-white active:scale-[0.97] transition-transform"
            >
              Enable Morning Reminder
            </button>
          )}
        </div>
      )}
    </div>
  );
}
