'use client';

import { Container } from '@/components/ui/Container';
import { StarRating } from '@/components/ui/StarRating';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useLiveConfig } from '@/lib/use-config';

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K+`;
  return n.toString();
}

export function SocialProof() {
  const cfg = useLiveConfig();
  const { socialProof } = cfg;
  const hasAppStore = socialProof.appStoreRating && socialProof.appStoreReviewCount;
  const hasPlayStore = socialProof.playStoreRating && socialProof.playStoreReviewCount;

  if (!hasAppStore && !hasPlayStore) return null;

  return (
    <section className="py-12 md:py-16">
      <Container>
        <AnimatedSection>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {hasAppStore && (
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold tabular-nums text-[var(--color-text)]">{socialProof.appStoreRating}</span>
                  <StarRating rating={socialProof.appStoreRating!} size={20} />
                </div>
                <span className="mt-1 text-sm text-[var(--color-text-secondary)]">{formatCount(socialProof.appStoreReviewCount!)} ratings on App Store</span>
              </div>
            )}
            {hasAppStore && hasPlayStore && <div className="hidden h-10 w-px bg-[var(--color-border)] md:block" />}
            {hasPlayStore && (
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold tabular-nums text-[var(--color-text)]">{socialProof.playStoreRating}</span>
                  <StarRating rating={socialProof.playStoreRating!} size={20} />
                </div>
                <span className="mt-1 text-sm text-[var(--color-text-secondary)]">{formatCount(socialProof.playStoreReviewCount!)} ratings on Google Play</span>
              </div>
            )}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
