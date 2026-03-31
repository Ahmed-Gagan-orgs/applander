'use client';

import { Container } from '@/components/ui/Container';
import { ReviewCard } from '@/components/ui/ReviewCard';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';
import { useLiveConfig } from '@/lib/use-config';

export function Reviews() {
  const cfg = useLiveConfig();
  const { reviews } = cfg;

  if (!reviews.length) return null;

  return (
    <section id="reviews" className="py-20 md:py-28">
      <Container>
        <AnimatedSection>
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">Loved by Thousands</h2>
          <p className="mx-auto mb-12 max-w-lg text-center text-[var(--color-text-secondary)]">See what our users have to say about their experience.</p>
        </AnimatedSection>
        <StaggerContainer className="columns-1 gap-4 sm:columns-2 lg:columns-4 [&>div]:mb-4 [&>div]:break-inside-avoid">
          {reviews.map((review, i) => (
            <StaggerItem key={review.author + i}>
              <ReviewCard author={review.author} rating={review.rating} text={review.text} date={review.date} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
