import type { MetadataRoute } from 'next';
import { getConfig } from '@/lib/config';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const cfg = getConfig();
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${cfg.app.websiteUrl}/sitemap.xml`,
  };
}
