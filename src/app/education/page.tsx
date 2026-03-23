import { educationTopics } from "@/data/education";
import PageHeader from "@/components/PageHeader";
import EducationCard from "@/components/EducationCard";

export default function EducationPage() {
  return (
    <div>
      <PageHeader
        title="Learn & Understand"
        emoji="📚"
        subtitle="Simple explanations about why healthy habits matter"
      />

      <div className="space-y-4">
        {educationTopics.map((topic) => (
          <EducationCard key={topic.id} topic={topic} />
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <h2 className="font-extrabold text-base">🔜 Coming Soon</h2>
        {[
          { label: "📊 Blood Sugar Log", desc: "Track your daily readings" },
          { label: "⚖️ Weight Tracker", desc: "Monitor your progress" },
          { label: "📝 Doctor Notes", desc: "Save notes from doctor visits" },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-gray-100 rounded-2xl p-4 border border-gray-200 opacity-60"
          >
            <h3 className="font-bold text-base text-text-secondary">
              {item.label}
            </h3>
            <p className="font-semibold text-sm text-text-secondary">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
