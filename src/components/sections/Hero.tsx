'use client';

import Image from 'next/image';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { Container } from '@/components/ui/Container';
import { DownloadButton } from '@/components/ui/DownloadButton';
import { DeviceMockup } from '@/components/ui/DeviceMockup';
import { useLiveConfig } from '@/lib/use-config';

function renderHeadline(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => (
    <span key={i}>
      {line}
      {i < lines.length - 1 && <br />}
    </span>
  ));
}

function formatUsers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n % 1_000 === 0 ? 0 : 1)}K`;
  return n.toString();
}

function HeroDevice({ screenshot, deviceType }: { screenshot: string; deviceType: any }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      className="cursor-default"
    >
      {/* Glow behind device */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 scale-[0.85]"
        style={{
          background: 'radial-gradient(ellipse at center, var(--color-primary) 0%, transparent 70%)',
          opacity: 0.15,
          filter: 'blur(60px)',
          transform: 'translateZ(-50px)',
        }}
      />
      <DeviceMockup screenshot={screenshot} deviceType={deviceType} priority />
    </motion.div>
  );
}

export function Hero() {
  const cfg = useLiveConfig();
  const { socialProof } = cfg;
  const totalUsers = socialProof.totalUsers;
  const bestRating = socialProof.appStoreRating ?? socialProof.playStoreRating;

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: '900px', height: '900px', background: `radial-gradient(circle, var(--color-primary) 0%, transparent 70%)`, opacity: 0.07, filter: 'blur(100px)' }}
      />

      <Container className="relative flex flex-col items-center text-center">
        {/* App Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-8 relative h-24 w-24 overflow-hidden rounded-[22px] shadow-2xl md:h-28 md:w-28"
        >
          <Image src={cfg.app.icon} alt={cfg.app.name} fill className="object-cover" priority sizes="112px" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight text-[var(--color-text)] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {renderHeadline(cfg.hero.headline)}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-text-secondary)] md:text-xl"
        >
          {cfg.hero.subheadline}
        </motion.p>

        {/* "Loved by X users" badge */}
        {totalUsers && bestRating && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-6 inline-flex items-center gap-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-5 py-2.5 backdrop-blur-sm"
          >
            {/* Overlapping avatar photos */}
            <div className="flex -space-x-2.5">
              {(socialProof.avatars ?? []).slice(0, 3).map((src, i) => (
                <div key={i} className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[var(--color-background)]">
                  <Image src={src} alt="" fill className="object-cover" sizes="32px" />
                </div>
              ))}
            </div>
            <span className="text-sm text-[var(--color-text)]">
              Loved by <strong>{formatUsers(totalUsers)}</strong> users with <span className="text-yellow-400">&#9733;</span> <strong>{bestRating}</strong> rating
            </span>
          </motion.div>
        )}

        {/* Download Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          {cfg.app.appStoreUrl && <DownloadButton store="appstore" href={cfg.app.appStoreUrl} />}
          {cfg.app.playStoreUrl && <DownloadButton store="playstore" href={cfg.app.playStoreUrl} />}
        </motion.div>

        {/* 3D Tilting Hero Device */}
        {cfg.hero.heroScreenshot && (
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-16 md:mt-20"
            style={{ perspective: '1200px' }}
          >
            <HeroDevice screenshot={cfg.hero.heroScreenshot} deviceType={cfg.screenshots.deviceType} />
          </motion.div>
        )}
      </Container>
    </section>
  );
}
