import { EducationTopic } from "@/types";

interface EducationCardProps {
  topic: EducationTopic;
}

export default function EducationCard({ topic }: EducationCardProps) {
  return (
    <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
      <div className="flex items-start gap-3">
        <span className="text-3xl">{topic.emoji}</span>
        <div className="flex-1">
          <h3 className="font-extrabold text-base text-text mb-2">
            {topic.title}
          </h3>
          <p className="font-semibold text-sm text-text-secondary leading-relaxed">
            {topic.content}
          </p>
        </div>
      </div>
    </div>
  );
}
