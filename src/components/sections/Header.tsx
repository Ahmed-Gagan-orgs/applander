'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { useLiveConfig } from '@/lib/use-config';

export function Header() {
  const cfg = useLiveConfig();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const downloadUrl = cfg.app.appStoreUrl || cfg.app.playStoreUrl || '#';

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--color-border)] bg-[var(--color-background)]/80 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-8 w-8 overflow-hidden rounded-lg">
            <Image src={cfg.app.icon} alt={cfg.app.name} fill className="object-cover" sizes="32px" />
          </div>
          <span className="text-lg font-semibold text-[var(--color-text)]">{cfg.app.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {cfg.nav.links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]">
              {link.label}
            </Link>
          ))}
          {cfg.nav.showDownloadButton && (
            <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[var(--color-primary)] px-5 py-2 text-sm font-medium text-white transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]">
              Download
            </a>
          )}
        </nav>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="flex items-center justify-center md:hidden" aria-label="Toggle menu">
          {mobileOpen ? <X size={24} className="text-[var(--color-text)]" /> : <Menu size={24} className="text-[var(--color-text)]" />}
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur-xl md:hidden">
            <Container className="flex flex-col gap-4 py-6">
              {cfg.nav.links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-base text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)]">
                  {link.label}
                </Link>
              ))}
              {cfg.nav.showDownloadButton && (
                <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex w-fit rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-medium text-white">
                  Download
                </a>
              )}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
