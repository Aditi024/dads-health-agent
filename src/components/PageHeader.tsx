import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  emoji?: string;
  faIcon?: IconDefinition;
}

export default function PageHeader({ title, subtitle, emoji, faIcon }: PageHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-extrabold text-text flex items-center gap-2">
        {faIcon && <FontAwesomeIcon icon={faIcon} className="w-6 h-6 text-primary" />}
        {emoji && !faIcon && <span>{emoji}</span>}
        {title}
      </h1>
      {subtitle && (
        <p className="text-base text-text-secondary mt-1 font-semibold">
          {subtitle}
        </p>
      )}
    </div>
  );
}
