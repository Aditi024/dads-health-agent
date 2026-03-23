interface PageHeaderProps {
  title: string;
  subtitle?: string;
  emoji?: string;
}

export default function PageHeader({ title, subtitle, emoji }: PageHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-extrabold text-text">
        {emoji && <span className="mr-2">{emoji}</span>}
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
