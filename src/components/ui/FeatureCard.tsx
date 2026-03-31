import { IconRenderer } from './IconRenderer';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all duration-300 hover:border-[var(--color-primary)] hover:shadow-lg">
      <div className="mb-4 inline-flex rounded-xl bg-[var(--color-primary)]/10 p-3">
        <IconRenderer name={icon} size={24} className="text-[var(--color-primary)]" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-[var(--color-text)]">{title}</h3>
      <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">{description}</p>
    </div>
  );
}
