'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { useLiveConfig } from '@/lib/use-config';

export function CTA() {
  const cfg = useLiveConfig();

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(ellipse at center, var(--color-primary) 0%, transparent 70%)`, opacity: 0.08 }} />
      <Container className="relative">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex flex-col items-center text-center">
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl">Ready to Get Started?</h2>
          <p className="mt-4 max-w-md text-lg text-[var(--color-text-secondary)]">Download {cfg.app.name} today and start your journey.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {cfg.app.appStoreUrl && <DownloadButton store="appstore" href={cfg.app.appStoreUrl} />}
            {cfg.app.playStoreUrl && <DownloadButton store="playstore" href={cfg.app.playStoreUrl} />}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
