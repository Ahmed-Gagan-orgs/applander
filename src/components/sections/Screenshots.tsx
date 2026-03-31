'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { DeviceMockup } from '@/components/ui/DeviceMockup';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useLiveConfig } from '@/lib/use-config';

export function Screenshots() {
  const cfg = useLiveConfig();
  const { screenshots } = cfg;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);

  if (!screenshots.images.length) return null;

  return (
    <section ref={sectionRef} className="py-20 md:py-28">
      <Container>
        <AnimatedSection>
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">See It in Action</h2>
          <p className="mx-auto mb-12 max-w-lg text-center text-[var(--color-text-secondary)]">Beautifully designed screens that make every interaction a delight.</p>
        </AnimatedSection>
      </Container>
      <motion.div style={{ x }} className="relative">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:gap-8 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          {screenshots.images.map((src, i) => (
            <motion.div key={src} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="flex-shrink-0 snap-center">
              <DeviceMockup screenshot={src} deviceType={screenshots.deviceType} className="w-[240px] md:w-[280px]" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
