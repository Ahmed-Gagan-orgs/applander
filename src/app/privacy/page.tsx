import { Container } from '@/components/ui/Container';
import { getConfig } from '@/lib/config';

const cfg = getConfig();

export default function PrivacyPage() {
  const { privacyPolicy } = cfg.legal;

  return (
    <div className="pt-28 pb-20">
      <Container className="max-w-3xl">
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-[var(--color-text)]">
          Privacy Policy
        </h1>
        <p className="mb-10 text-sm text-[var(--color-text-secondary)]">
          Effective date: {privacyPolicy.effectiveDate}
        </p>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          {privacyPolicy.sections.map((section) => (
            <div key={section.title} className="mb-8">
              <h2 className="mb-3 text-xl font-semibold text-[var(--color-text)]">
                {section.title}
              </h2>
              <p className="leading-relaxed text-[var(--color-text-secondary)]">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
