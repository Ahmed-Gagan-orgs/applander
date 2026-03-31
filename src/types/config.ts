/** Theme preset names */
export type ThemePreset = 'apple-dark' | 'apple-light' | 'minimal' | 'vibrant' | 'custom';

/** Device frame types for screenshot display */
export type DeviceType = 'iphone-15-pro' | 'iphone-14' | 'ipad' | 'android';

/** Border radius scale options */
export type BorderRadiusScale = 'none' | 'sm' | 'md' | 'lg' | 'full';

/** Theme color tokens */
export interface ThemeColors {
  /** Primary brand color (buttons, links, accents) */
  primary: string;
  /** Secondary color for supporting elements */
  secondary: string;
  /** Accent color for highlights and special elements */
  accent: string;
  /** Page background color */
  background: string;
  /** Surface/card background color */
  surface: string;
  /** Primary text color */
  text: string;
  /** Secondary/muted text color */
  textSecondary: string;
  /** Border color for cards, dividers */
  border: string;
  /** Gradient start color (optional, for hero/CTA backgrounds) */
  gradientFrom?: string;
  /** Gradient end color */
  gradientTo?: string;
}

/** Font configuration */
export interface FontConfig {
  /** Google Font name for headings (e.g., "Inter", "DM Sans", "Space Grotesk") */
  heading: string;
  /** Google Font name for body text */
  body: string;
}

/** Theme configuration */
export interface ThemeConfig {
  /** Use a preset as a base, then override with colors/font below */
  preset: ThemePreset;
  /** Custom color overrides (merged on top of preset) */
  colors?: Partial<ThemeColors>;
  /** Font families */
  font?: Partial<FontConfig>;
  /** Border radius scale for cards and UI elements */
  borderRadius?: BorderRadiusScale;
  /** Enable dark mode as default */
  darkMode?: boolean;
}

/** App information */
export interface AppConfig {
  /** App name displayed in header and hero */
  name: string;
  /** Short tagline (shown under the name in hero) */
  tagline: string;
  /** Longer description of the app */
  description: string;
  /** Path to app icon (relative to /public, e.g., "/assets/icon.png") */
  icon: string;
  /** Apple App Store URL */
  appStoreUrl?: string;
  /** Google Play Store URL */
  playStoreUrl?: string;
  /** Website URL (used for SEO and canonical links) */
  websiteUrl: string;
}

/** Hero section configuration */
export interface HeroConfig {
  /** Large headline text */
  headline: string;
  /** Subheadline / supporting text */
  subheadline: string;
  /** Path to the hero screenshot displayed in device mockup */
  heroScreenshot?: string;
}

/** Screenshots section configuration */
export interface ScreenshotsConfig {
  /** Array of screenshot image paths (relative to /public) */
  images: string[];
  /** Device frame type for displaying screenshots */
  deviceType: DeviceType;
}

/** A single feature item */
export interface FeatureItem {
  /** Lucide icon name (e.g., "smartphone", "shield", "zap") */
  icon: string;
  /** Feature title */
  title: string;
  /** Feature description */
  description: string;
}

/** A single review/testimonial */
export interface ReviewItem {
  /** Reviewer name */
  author: string;
  /** Star rating (1-5) */
  rating: number;
  /** Review text */
  text: string;
  /** Review date (optional, e.g., "2024-03-15") */
  date?: string;
}

/** Social proof / ratings display */
export interface SocialProofConfig {
  /** App Store average rating (e.g., 4.8) */
  appStoreRating?: number;
  /** App Store review count (e.g., 12000) */
  appStoreReviewCount?: number;
  /** Play Store average rating */
  playStoreRating?: number;
  /** Play Store review count */
  playStoreReviewCount?: number;
  /** Total users / downloads (e.g., 5000000 for "5M") for the hero badge */
  totalUsers?: number;
  /** Avatar images for the "Loved by" badge (3 recommended, paths relative to /public) */
  avatars?: string[];
}

/** Navigation link */
export interface NavLink {
  /** Display text */
  label: string;
  /** URL or path */
  href: string;
}

/** Navigation configuration */
export interface NavConfig {
  /** Navigation links shown in header */
  links: NavLink[];
  /** Show a download/CTA button in the header */
  showDownloadButton: boolean;
}

/** Footer social links */
export interface SocialLinks {
  twitter?: string;
  github?: string;
  instagram?: string;
  linkedin?: string;
  website?: string;
}

/** Footer configuration */
export interface FooterConfig {
  /** Developer or company name */
  developer: string;
  /** Contact email */
  email?: string;
  /** Social media links */
  socialLinks?: SocialLinks;
  /** Copyright text (e.g., "2024 Your Company") */
  copyright: string;
}

/** SEO configuration */
export interface SEOConfig {
  /** Page title (shown in browser tab) */
  title: string;
  /** Meta description */
  description: string;
  /** Open Graph image path */
  ogImage?: string;
  /** SEO keywords */
  keywords?: string[];
}

/** A section in a legal page */
export interface LegalSection {
  /** Section heading */
  title: string;
  /** Section content (supports basic HTML) */
  content: string;
}

/** Legal page configuration */
export interface LegalPageConfig {
  /** Effective date of the policy */
  effectiveDate: string;
  /** Sections of the legal document */
  sections: LegalSection[];
}

/** Legal pages configuration */
export interface LegalConfig {
  /** Privacy policy content */
  privacyPolicy: LegalPageConfig;
  /** Terms of service content */
  termsOfService: LegalPageConfig;
}

/** Background effects configuration */
export interface BackgroundConfig {
  /** Enable particle animation */
  particles?: boolean;
  /** Particle color (defaults to theme primary) */
  particleColor?: string;
  /** Number of particles (default: 50) */
  particleCount?: number;
  /** Show connecting lines between nearby particles */
  connectLines?: boolean;
  /** Mouse interaction: particles repel from cursor */
  mouseInteraction?: boolean;
}

/** Blog configuration */
export interface BlogConfig {
  /** Enable the blog section */
  enabled: boolean;
  /** Directory containing markdown blog posts (relative to project root) */
  postsDirectory?: string;
}

/** Complete applander configuration */
export interface AppLanderConfig {
  /** App information */
  app: AppConfig;
  /** Theme and visual customization */
  theme: ThemeConfig;
  /** Hero section */
  hero: HeroConfig;
  /** Screenshots carousel */
  screenshots: ScreenshotsConfig;
  /** Feature list */
  features: FeatureItem[];
  /** User reviews and testimonials */
  reviews: ReviewItem[];
  /** Ratings and social proof */
  socialProof: SocialProofConfig;
  /** Navigation */
  nav: NavConfig;
  /** Footer */
  footer: FooterConfig;
  /** SEO metadata */
  seo: SEOConfig;
  /** Legal pages */
  legal: LegalConfig;
  /** Blog settings */
  blog: BlogConfig;
  /** Background effects */
  background?: BackgroundConfig;
}
