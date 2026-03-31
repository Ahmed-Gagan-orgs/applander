import prompts from 'prompts';
import fs from 'fs';
import path from 'path';
// @ts-expect-error - no type declarations
import appStoreScraper from 'app-store-scraper';
// @ts-expect-error - no type declarations
import gplay from 'google-play-scraper';

const ROOT = path.resolve(__dirname, '..');

interface AppData {
  name: string;
  description: string;
  tagline: string;
  icon: string;
  screenshots: string[];
  rating: number;
  reviewCount: number;
  reviews: Array<{ author: string; rating: number; text: string; date?: string }>;
}

async function downloadFile(url: string, dest: string): Promise<void> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to download: ${url}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buffer);
}

function parseAppStoreId(url: string): string | null {
  const match = url.match(/id(\d+)/);
  return match ? match[1] : null;
}

function parsePlayStoreId(url: string): string | null {
  const match = url.match(/id=([a-zA-Z0-9_.]+)/);
  return match ? match[1] : null;
}

async function fetchAppStoreData(appId: string): Promise<AppData | null> {
  try {
    console.log('  Fetching App Store data...');
    const app = await appStoreScraper.app({ id: Number(appId) });

    let reviews: AppData['reviews'] = [];
    try {
      const rawReviews = await appStoreScraper.reviews({
        id: Number(appId),
        page: 1,
        sort: appStoreScraper.sort.RECENT,
      });
      reviews = rawReviews.slice(0, 12).map((r: any) => ({
        author: r.userName ?? 'User',
        rating: r.score ?? 5,
        text: r.text ?? r.title ?? '',
        date: r.updated ? new Date(r.updated).toISOString().split('T')[0] : undefined,
      }));
    } catch {
      console.log('  Could not fetch reviews (this is normal for some apps).');
    }

    return {
      name: app.title ?? 'App',
      description: app.description ?? '',
      tagline: app.description?.split('.')[0]?.trim().slice(0, 80) ?? '',
      icon: app.icon ?? '',
      screenshots: (app.screenshots ?? []).slice(0, 6),
      rating: app.score ?? 0,
      reviewCount: app.reviews ?? 0,
      reviews,
    };
  } catch (err) {
    console.error('  Failed to fetch App Store data:', (err as Error).message);
    return null;
  }
}

async function fetchPlayStoreData(packageName: string): Promise<AppData | null> {
  try {
    console.log('  Fetching Google Play data...');
    const app = await gplay.app({ appId: packageName });

    let reviews: AppData['reviews'] = [];
    try {
      const rawReviews = await gplay.reviews({ appId: packageName, num: 12 });
      reviews = (rawReviews.data ?? []).slice(0, 12).map((r: any) => ({
        author: r.userName ?? 'User',
        rating: r.score ?? 5,
        text: r.text ?? '',
        date: r.date ? new Date(r.date).toISOString().split('T')[0] : undefined,
      }));
    } catch {
      console.log('  Could not fetch Play Store reviews.');
    }

    return {
      name: app.title ?? 'App',
      description: app.description ?? '',
      tagline: app.summary ?? app.description?.split('.')[0]?.trim().slice(0, 80) ?? '',
      icon: app.icon ?? '',
      screenshots: (app.screenshots ?? []).slice(0, 6),
      rating: app.score ?? 0,
      reviewCount: app.ratings ?? 0,
      reviews,
    };
  } catch (err) {
    console.error('  Failed to fetch Play Store data:', (err as Error).message);
    return null;
  }
}

function generateConfig(opts: {
  appStore?: AppData;
  playStore?: AppData;
  appStoreUrl?: string;
  playStoreUrl?: string;
  preset: string;
  screenshotPaths: string[];
  iconPath: string;
}): string {
  const app = opts.appStore ?? opts.playStore;
  if (!app) throw new Error('No app data available');

  const reviews = [
    ...(opts.appStore?.reviews ?? []),
    ...(opts.playStore?.reviews ?? []),
  ].slice(0, 8);

  const reviewsStr = reviews
    .map(
      (r) =>
        `    {\n      author: ${JSON.stringify(r.author)},\n      rating: ${r.rating},\n      text: ${JSON.stringify(r.text)},${r.date ? `\n      date: ${JSON.stringify(r.date)},` : ''}\n    }`
    )
    .join(',\n');

  const screenshotsStr = opts.screenshotPaths.map((p) => `      '${p}'`).join(',\n');

  const featuresStr = `    {
      icon: 'zap',
      title: 'Lightning Fast',
      description: 'Built for speed and performance.',
    },
    {
      icon: 'shield',
      title: 'Privacy First',
      description: 'Your data stays on your device.',
    },
    {
      icon: 'palette',
      title: 'Beautiful Design',
      description: 'Crafted with attention to every detail.',
    },
    {
      icon: 'smartphone',
      title: 'Home Widgets',
      description: 'Quick access right from your home screen.',
    },
    {
      icon: 'bell',
      title: 'Smart Reminders',
      description: 'Never miss what matters most.',
    },
    {
      icon: 'chart-bar',
      title: 'Insights & Analytics',
      description: 'Track your progress with beautiful charts.',
    }`;

  return `import type { AppLanderConfig } from './src/types/config';

export const config: AppLanderConfig = {
  app: {
    name: ${JSON.stringify(app.name)},
    tagline: ${JSON.stringify(app.tagline)},
    description: ${JSON.stringify(app.description)},
    icon: '${opts.iconPath}',
    ${opts.appStoreUrl ? `appStoreUrl: ${JSON.stringify(opts.appStoreUrl)},` : '// appStoreUrl: undefined,'}
    ${opts.playStoreUrl ? `playStoreUrl: ${JSON.stringify(opts.playStoreUrl)},` : '// playStoreUrl: undefined,'}
    websiteUrl: 'https://yourapp.com',
  },

  theme: {
    preset: '${opts.preset}',
  },

  hero: {
    headline: ${JSON.stringify(app.name + '\nReimagined.')},
    subheadline: ${JSON.stringify(app.tagline)},
    heroScreenshot: '${opts.screenshotPaths[0] ?? '/assets/screenshots/screenshot-1.png'}',
  },

  screenshots: {
    images: [
${screenshotsStr}
    ],
    deviceType: 'iphone-15-pro',
  },

  features: [
${featuresStr}
  ],

  reviews: [
${reviewsStr}
  ],

  socialProof: {
    ${opts.appStore ? `appStoreRating: ${opts.appStore.rating.toFixed(1)},\n    appStoreReviewCount: ${opts.appStore.reviewCount},` : '// appStoreRating: undefined,\n    // appStoreReviewCount: undefined,'}
    ${opts.playStore ? `playStoreRating: ${opts.playStore.rating.toFixed(1)},\n    playStoreReviewCount: ${opts.playStore.reviewCount},` : '// playStoreRating: undefined,\n    // playStoreReviewCount: undefined,'}
  },

  nav: {
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Blog', href: '/blog' },
    ],
    showDownloadButton: true,
  },

  footer: {
    developer: 'Your Name',
    email: 'hello@yourapp.com',
    socialLinks: {
      twitter: 'https://twitter.com/yourapp',
    },
    copyright: '${new Date().getFullYear()} Your Name. All rights reserved.',
  },

  seo: {
    title: ${JSON.stringify(app.name + ' - ' + app.tagline)},
    description: ${JSON.stringify(app.description.slice(0, 160))},
    ogImage: '/assets/og-image.png',
    keywords: [${JSON.stringify(app.name.toLowerCase())}, 'app', 'iOS', 'Android'],
  },

  legal: {
    privacyPolicy: {
      effectiveDate: '${new Date().toISOString().split('T')[0]}',
      sections: [
        {
          title: 'Information We Collect',
          content: 'We do not collect any personal information. All your data is stored locally on your device.',
        },
        {
          title: 'Data Storage',
          content: 'All app data is stored securely on your device. We do not have access to your data.',
        },
        {
          title: 'Contact Us',
          content: 'If you have questions about this privacy policy, contact us at hello@yourapp.com.',
        },
      ],
    },
    termsOfService: {
      effectiveDate: '${new Date().toISOString().split('T')[0]}',
      sections: [
        {
          title: 'Terms of Use',
          content: 'By using this app, you agree to these terms of service.',
        },
        {
          title: 'License',
          content: 'We grant you a limited, non-exclusive license to use the app for personal purposes.',
        },
        {
          title: 'Contact',
          content: 'For questions regarding these terms, contact us at hello@yourapp.com.',
        },
      ],
    },
  },

  blog: {
    enabled: true,
    postsDirectory: 'content/blog',
  },
};
`;
}

async function main() {
  console.log('\n');
  console.log('  ╔═══════════════════════════════════════╗');
  console.log('  ║         applander setup                ║');
  console.log('  ║   App Landing Page Generator           ║');
  console.log('  ╚═══════════════════════════════════════╝');
  console.log('\n');

  // App Store URL
  const { appStoreUrl } = await prompts({
    type: 'text',
    name: 'appStoreUrl',
    message: 'Apple App Store URL (e.g., https://apps.apple.com/app/id123456789):',
    validate: (v: string) =>
      !v || parseAppStoreId(v) ? true : 'Invalid URL. It should contain an app ID like "id123456789".',
  });

  // Google Play URL
  const { playStoreUrl } = await prompts({
    type: 'text',
    name: 'playStoreUrl',
    message: 'Google Play URL (optional, press Enter to skip):',
  });

  // Theme preset
  const { preset } = await prompts({
    type: 'select',
    name: 'preset',
    message: 'Select a theme preset:',
    choices: [
      { title: 'Apple Dark', description: 'Dark theme inspired by apple.com', value: 'apple-dark' },
      { title: 'Apple Light', description: 'Light theme inspired by apple.com', value: 'apple-light' },
      { title: 'Minimal', description: 'Clean, light, ultra-minimal', value: 'minimal' },
      { title: 'Vibrant', description: 'Dark with colorful gradients', value: 'vibrant' },
    ],
  });

  if (!preset) {
    console.log('\nSetup cancelled.');
    process.exit(0);
  }

  console.log('\nFetching app data...\n');

  // Fetch data
  let appStoreData: AppData | null = null;
  let playStoreData: AppData | null = null;

  if (appStoreUrl) {
    const appId = parseAppStoreId(appStoreUrl);
    if (appId) {
      appStoreData = await fetchAppStoreData(appId);
    }
  }

  if (playStoreUrl) {
    const packageName = parsePlayStoreId(playStoreUrl);
    if (packageName) {
      playStoreData = await fetchPlayStoreData(packageName);
    }
  }

  if (!appStoreData && !playStoreData) {
    console.log('\nCould not fetch app data from either store.');
    console.log('A default config.ts has been preserved. Edit it manually.\n');
    process.exit(0);
  }

  const primaryData = appStoreData ?? playStoreData!;

  // Download assets
  console.log('\nDownloading assets...\n');

  const assetsDir = path.join(ROOT, 'public', 'assets');
  const screenshotsDir = path.join(assetsDir, 'screenshots');
  fs.mkdirSync(screenshotsDir, { recursive: true });

  let iconPath = '/assets/icon.png';
  if (primaryData.icon) {
    try {
      await downloadFile(primaryData.icon, path.join(assetsDir, 'icon.png'));
      console.log('  Downloaded app icon.');
    } catch {
      console.log('  Could not download icon.');
    }
  }

  const screenshotPaths: string[] = [];
  for (let i = 0; i < primaryData.screenshots.length; i++) {
    const filename = `screenshot-${i + 1}.png`;
    try {
      await downloadFile(primaryData.screenshots[i], path.join(screenshotsDir, filename));
      screenshotPaths.push(`/assets/screenshots/${filename}`);
      console.log(`  Downloaded screenshot ${i + 1}/${primaryData.screenshots.length}`);
    } catch {
      console.log(`  Could not download screenshot ${i + 1}.`);
    }
  }

  // Generate config
  console.log('\nGenerating config.ts...\n');

  const configContent = generateConfig({
    appStore: appStoreData ?? undefined,
    playStore: playStoreData ?? undefined,
    appStoreUrl: appStoreUrl || undefined,
    playStoreUrl: playStoreUrl || undefined,
    preset,
    screenshotPaths,
    iconPath,
  });

  fs.writeFileSync(path.join(ROOT, 'config.ts'), configContent, 'utf-8');

  console.log('  config.ts generated successfully!\n');
  console.log('  ─────────────────────────────────────');
  console.log(`  App:          ${primaryData.name}`);
  console.log(`  Rating:       ${primaryData.rating.toFixed(1)} / 5`);
  console.log(`  Reviews:      ${primaryData.reviewCount.toLocaleString()}`);
  console.log(`  Screenshots:  ${screenshotPaths.length} downloaded`);
  console.log(`  Theme:        ${preset}`);
  console.log('  ─────────────────────────────────────\n');
  console.log('  Next steps:');
  console.log('    1. Run "pnpm dev" to start the dev server');
  console.log('    2. Open http://localhost:3000 to preview');
  console.log('    3. Edit config.ts to customize your landing page\n');
}

main().catch(console.error);
