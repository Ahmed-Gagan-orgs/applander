import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { appStoreUrl, playStoreUrl } = await request.json();

    const results: Record<string, unknown> = {};

    if (appStoreUrl) {
      const appIdMatch = appStoreUrl.match(/id(\d+)/);
      if (appIdMatch) {
        const appStoreScraper = require('app-store-scraper');
        const app = await appStoreScraper.app({ id: Number(appIdMatch[1]) });

        // Download icon
        const assetsDir = path.join(process.cwd(), 'public', 'assets');
        const screenshotsDir = path.join(assetsDir, 'screenshots');
        fs.mkdirSync(screenshotsDir, { recursive: true });

        if (app.icon) {
          const iconRes = await fetch(app.icon);
          if (iconRes.ok) {
            const buf = Buffer.from(await iconRes.arrayBuffer());
            fs.writeFileSync(path.join(assetsDir, 'icon.png'), buf);
          }
        }

        // Download screenshots
        const screenshotPaths: string[] = [];
        const screenshots = (app.screenshots ?? []).slice(0, 6);
        for (let i = 0; i < screenshots.length; i++) {
          try {
            const res = await fetch(screenshots[i]);
            if (res.ok) {
              const buf = Buffer.from(await res.arrayBuffer());
              const filename = `screenshot-${i + 1}.png`;
              fs.writeFileSync(path.join(screenshotsDir, filename), buf);
              screenshotPaths.push(`/assets/screenshots/${filename}`);
            }
          } catch { /* skip */ }
        }

        // Fetch reviews
        let reviews: Array<{ author: string; rating: number; text: string; date?: string }> = [];
        try {
          const rawReviews = await appStoreScraper.reviews({
            id: Number(appIdMatch[1]),
            page: 1,
            sort: appStoreScraper.sort.RECENT,
          });
          reviews = rawReviews.slice(0, 10).map((r: any) => ({
            author: r.userName ?? 'User',
            rating: r.score ?? 5,
            text: r.text ?? r.title ?? '',
            date: r.updated ? new Date(r.updated).toISOString().split('T')[0] : undefined,
          }));
        } catch { /* skip */ }

        results.appStore = {
          name: app.title,
          description: app.description,
          tagline: app.description?.split('.')[0]?.trim().slice(0, 80) ?? '',
          rating: app.score,
          reviewCount: app.reviews,
          icon: '/assets/icon.png',
          screenshots: screenshotPaths,
          reviews,
        };
      }
    }

    if (playStoreUrl) {
      const pkgMatch = playStoreUrl.match(/id=([a-zA-Z0-9_.]+)/);
      if (pkgMatch) {
        const gplay = require('google-play-scraper');
        const app = await gplay.app({ appId: pkgMatch[1] });
        results.playStore = {
          name: app.title,
          description: app.description,
          tagline: app.summary ?? '',
          rating: app.score,
          reviewCount: app.ratings,
        };
      }
    }

    return NextResponse.json(results);
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
