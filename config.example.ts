/**
 * applander - App Landing Page Configuration
 *
 * This is the ONLY file you need to edit to customize your entire landing page.
 * Run `pnpm setup` to auto-generate this from your App Store/Play Store listing.
 *
 * All fields are typed with full IntelliSense support.
 */
import type { AppLanderConfig } from './src/types/config';

export const config: AppLanderConfig = {
  // ─────────────────────────────────────────────────
  // App Information
  // ─────────────────────────────────────────────────
  app: {
    name: 'YourApp',                                    // Displayed in header and hero
    tagline: 'Your productivity, reimagined.',           // Short tagline under the name
    description: 'A beautifully designed app...',        // Longer description for SEO
    icon: '/assets/icon.png',                            // App icon (relative to /public)
    appStoreUrl: 'https://apps.apple.com/app/id000000', // Apple App Store link
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.yourapp', // Google Play link
    websiteUrl: 'https://yourapp.com',                   // Your website URL (for SEO)
  },

  // ─────────────────────────────────────────────────
  // Theme & Visual Customization
  // ─────────────────────────────────────────────────
  theme: {
    // Preset options: 'apple-dark' | 'apple-light' | 'minimal' | 'vibrant' | 'custom'
    preset: 'apple-dark',

    // Override any preset colors (optional):
    colors: {
      primary: '#0A84FF',        // Buttons, links, accents
      secondary: '#5E5CE6',      // Supporting elements
      accent: '#FF9F0A',         // Highlights
      background: '#000000',     // Page background
      surface: '#1C1C1E',        // Card backgrounds
      text: '#F5F5F7',           // Primary text
      textSecondary: '#86868B',  // Muted text
      border: '#38383A',         // Borders, dividers
      gradientFrom: '#0A84FF',   // Gradient start (hero/CTA backgrounds)
      gradientTo: '#5E5CE6',     // Gradient end
    },

    // Font families (must be one of the pre-loaded Google Fonts):
    // Available: 'Inter', 'DM Sans', 'Space Grotesk', 'Poppins', 'Raleway',
    //           'Montserrat', 'Playfair Display', 'Outfit', 'Sora',
    //           'Plus Jakarta Sans', 'Manrope', 'Geist', 'Geist Mono'
    font: {
      heading: 'Inter',
      body: 'Inter',
    },

    // Border radius: 'none' | 'sm' | 'md' | 'lg' | 'full'
    borderRadius: 'lg',

    // Set true to use dark mode as default
    darkMode: true,
  },

  // ─────────────────────────────────────────────────
  // Hero Section
  // ─────────────────────────────────────────────────
  hero: {
    headline: 'Change Your Life\nOne Day at a Time',    // Use \n for line breaks
    subheadline: 'Track your habits and see your progress with beautiful visualizations.',
    heroScreenshot: '/assets/screenshots/screenshot-1.png',
  },

  // ─────────────────────────────────────────────────
  // Screenshots Carousel
  // ─────────────────────────────────────────────────
  screenshots: {
    images: [
      '/assets/screenshots/screenshot-1.png',
      '/assets/screenshots/screenshot-2.png',
      '/assets/screenshots/screenshot-3.png',
    ],
    // Device frame: 'iphone-15-pro' | 'iphone-14' | 'ipad' | 'android'
    deviceType: 'iphone-15-pro',
  },

  // ─────────────────────────────────────────────────
  // Features Grid
  // ─────────────────────────────────────────────────
  // Available icons: smartphone, star, shield, zap, heart, bell, clock, camera,
  // chart-bar, globe, lock, palette, settings, share, sparkles, target, trophy,
  // users, wifi, download, eye, file, flame, gift, headphones, image, layers,
  // layout, mail, map, message, mic, moon, music, pen, percent, refresh, search,
  // send, sun, tag, trending, upload, volume, wand, battery, book, calendar, check, cloud
  features: [
    {
      icon: 'chart-bar',
      title: 'Beautiful Analytics',
      description: 'See your progress with stunning charts.',
    },
    {
      icon: 'bell',
      title: 'Smart Reminders',
      description: 'Never miss a habit with intelligent reminders.',
    },
    // Add up to 6 features for best layout
  ],

  // ─────────────────────────────────────────────────
  // Reviews / Testimonials
  // ─────────────────────────────────────────────────
  reviews: [
    {
      author: 'Sarah M.',
      rating: 5,
      text: 'This app completely changed my daily routine.',
      date: '2024-11-15',  // Optional
    },
    // Add 4-8 reviews for best visual balance
  ],

  // ─────────────────────────────────────────────────
  // Social Proof (Ratings)
  // ─────────────────────────────────────────────────
  socialProof: {
    appStoreRating: 4.8,
    appStoreReviewCount: 12000,
    playStoreRating: 4.6,       // Optional
    playStoreReviewCount: 8500, // Optional
  },

  // ─────────────────────────────────────────────────
  // Navigation
  // ─────────────────────────────────────────────────
  nav: {
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Blog', href: '/blog' },
    ],
    showDownloadButton: true,
  },

  // ─────────────────────────────────────────────────
  // Footer
  // ─────────────────────────────────────────────────
  footer: {
    developer: 'Your Name',
    email: 'hello@yourapp.com',
    socialLinks: {
      twitter: 'https://twitter.com/yourapp',
      github: 'https://github.com/yourapp',
      instagram: 'https://instagram.com/yourapp',
      linkedin: 'https://linkedin.com/company/yourapp',
      // website: 'https://yoursite.com',
    },
    copyright: '2024 Your Name. All rights reserved.',
  },

  // ─────────────────────────────────────────────────
  // SEO
  // ─────────────────────────────────────────────────
  seo: {
    title: 'YourApp - Your productivity, reimagined.',
    description: 'A beautifully designed app for building habits.',
    ogImage: '/assets/og-image.png',
    keywords: ['habit tracker', 'productivity', 'iOS app'],
  },

  // ─────────────────────────────────────────────────
  // Legal Pages (Privacy Policy + Terms of Service)
  // ─────────────────────────────────────────────────
  legal: {
    privacyPolicy: {
      effectiveDate: '2024-01-01',
      sections: [
        {
          title: 'Information We Collect',
          content: 'We do not collect any personal information.',
        },
        {
          title: 'Contact Us',
          content: 'Contact us at hello@yourapp.com.',
        },
      ],
    },
    termsOfService: {
      effectiveDate: '2024-01-01',
      sections: [
        {
          title: 'Terms of Use',
          content: 'By using this app, you agree to these terms.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────────────
  // Blog
  // ─────────────────────────────────────────────────
  blog: {
    enabled: true,
    postsDirectory: 'content/blog',  // Markdown files go here
  },
};
