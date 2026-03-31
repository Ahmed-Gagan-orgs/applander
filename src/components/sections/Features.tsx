'use client';

import { Container } from '@/components/ui/Container';
import { FeatureCard } from '@/components/ui/FeatureCard';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';
import { useLiveConfig } from '@/lib/use-config';

export function Features() {
  const cfg = useLiveConfig();
  const { features } = cfg;

  if (!features.length) return null;

  return (
    <section id="features" className="py-20 md:py-28">
      <Container>
        <AnimatedSection>
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">Everything You Need</h2>
          <p className="mx-auto mb-12 max-w-lg text-center text-[var(--color-text-secondary)]">Packed with powerful features designed to help you succeed.</p>
        </AnimatedSection>
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <FeatureCard icon={feature.icon} title={feature.title} description={feature.description} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
