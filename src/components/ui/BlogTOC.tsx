'use client';

import { useEffect, useState } from 'react';
import type { TocItem } from '@/lib/blog';

interface BlogTOCProps {
  items: TocItem[];
}

export function BlogTOC({ items }: BlogTOCProps) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
    );

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className="sticky top-24">
      <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
        On this page
      </h4>
      <ul className="flex flex-col gap-1 border-l border-[var(--color-border)]">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`block border-l-2 py-1 text-sm transition-all ${
                item.level === 3 ? 'pl-6' : item.level === 4 ? 'pl-10' : 'pl-4'
              } ${
                activeId === item.id
                  ? 'border-[var(--color-primary)] text-[var(--color-primary)] font-medium'
                  : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:border-[var(--color-border)]'
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
