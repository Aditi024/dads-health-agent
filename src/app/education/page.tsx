import { educationTopics } from "@/data/education";
import PageHeader from "@/components/PageHeader";
import EducationCard from "@/components/EducationCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap, faClock, faChartLine, faWeightScale, faClipboardList } from "@fortawesome/free-solid-svg-icons";

const comingSoon = [
  { label: "Blood Sugar Log", desc: "Track your daily readings", icon: faChartLine },
  { label: "Weight Tracker", desc: "Monitor your progress", icon: faWeightScale },
  { label: "Doctor Notes", desc: "Save notes from doctor visits", icon: faClipboardList },
];

export default function EducationPage() {
  return (
    <div>
      <PageHeader
        title="Learn & Understand"
        faIcon={faGraduationCap}
        subtitle="Simple explanations about why healthy habits matter"
      />

      <div className="space-y-4">
        {educationTopics.map((topic) => (
          <EducationCard key={topic.id} topic={topic} />
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <h2 className="font-extrabold text-base flex items-center gap-2">
          <FontAwesomeIcon icon={faClock} className="w-4 h-4 text-text-secondary" />
          Coming Soon
        </h2>
        {comingSoon.map((item) => (
          <div
            key={item.label}
            className="bg-gray-100 rounded-2xl p-4 border border-gray-200 opacity-60"
          >
            <h3 className="font-bold text-base text-text-secondary flex items-center gap-2">
              <FontAwesomeIcon icon={item.icon} className="w-4 h-4" />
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
