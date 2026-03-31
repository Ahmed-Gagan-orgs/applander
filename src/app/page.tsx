import { Hero } from '@/components/sections/Hero';
import { SocialProof } from '@/components/sections/SocialProof';
import { Screenshots } from '@/components/sections/Screenshots';
import { Features } from '@/components/sections/Features';
import { Reviews } from '@/components/sections/Reviews';
import { CTA } from '@/components/sections/CTA';
import { getConfig } from '@/lib/config';

const cfg = getConfig();

export default function Page() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Screenshots />
      <Features />
      <Reviews />
      <CTA />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: cfg.app.name,
            description: cfg.app.description,
            applicationCategory: 'LifestyleApplication',
            operatingSystem: 'iOS, Android',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
            ...(cfg.socialProof.appStoreRating && {
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: cfg.socialProof.appStoreRating,
                ratingCount:
                  (cfg.socialProof.appStoreReviewCount ?? 0) +
                  (cfg.socialProof.playStoreReviewCount ?? 0),
                bestRating: 5,
                worstRating: 1,
              },
            }),
          }),
        }}
      />
    </>
  );
}
