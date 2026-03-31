import type { Metadata } from 'next';
import { getConfig, getCSSVariables, getResolvedTheme } from '@/lib/config';
import { getFontVariables } from '@/lib/fonts';
import { LenisProvider } from '@/components/providers/LenisProvider';
import { Header } from '@/components/sections/Header';
import { Footer } from '@/components/sections/Footer';
import { ParticleBackground } from '@/components/ui/ParticleBackground';
import { EditorProvider } from '@/components/editor/EditorProvider';
import './globals.css';

const cfg = getConfig();
const theme = getResolvedTheme();
const cssVars = getCSSVariables();

export const metadata: Metadata = {
  metadataBase: cfg.app.websiteUrl ? new URL(cfg.app.websiteUrl) : undefined,
  title: cfg.seo.title,
  description: cfg.seo.description,
  keywords: cfg.seo.keywords,
  icons: { icon: cfg.app.icon },
  openGraph: {
    title: cfg.seo.title,
    description: cfg.seo.description,
    siteName: cfg.app.name,
    type: 'website',
    ...(cfg.seo.ogImage && { images: [{ url: cfg.seo.ogImage }] }),
  },
  twitter: {
    card: 'summary_large_image',
    title: cfg.seo.title,
    description: cfg.seo.description,
    ...(cfg.seo.ogImage && { images: [cfg.seo.ogImage] }),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = getFontVariables(theme.fontHeading, theme.fontBody);
  const cssString = Object.entries(cssVars)
    .map(([key, value]) => `${key}: ${value};`)
    .join('\n    ');

  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
  :root {
    ${cssString}
    --font-heading: ${theme.fontHeading}, system-ui, sans-serif;
    --font-body: ${theme.fontBody}, system-ui, sans-serif;
  }`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] antialiased">
        <EditorProvider>
          <LenisProvider>
            <ParticleBackground />
            <Header />
            <main className="relative z-10">{children}</main>
            <Footer />
          </LenisProvider>
        </EditorProvider>
      </body>
    </html>
  );
}
