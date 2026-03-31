# applander

A premium, production-ready boilerplate for creating beautiful iOS & Android app landing pages. Inspired by the minimalism of [habitkit.app](https://www.habitkit.app/) and the elegance of [apple.com](https://www.apple.com/).

**One config file. One command. Your landing page is live.**

## Features

- **Single Config File** — Everything from app name to theme colors to legal pages is controlled from one `config.ts` file with full TypeScript autocomplete
- **Auto-Setup from App Store** — Run `pnpm run setup`, paste your App Store or Play Store URL, and the CLI fetches your app name, description, icon, screenshots, reviews, and ratings automatically
- **4 Theme Presets** — Apple Dark, Apple Light, Minimal, and Vibrant. Deep color customization with 10+ token overrides
- **Interactive Dev Editor** — Visual editing panel in dev mode. Change text, colors, themes, features, reviews, and images live. Saves directly to `config.ts`
- **3D Hero Device Mockup** — CSS-only iPhone/iPad/Android device frames with interactive 3D tilt effect that follows the mouse
- **Particle Background** — Canvas-based particle system with mouse repulsion, connecting lines, fully configurable
- **Blog System** — Markdown-based blog with table of contents sidebar, scroll progress indicator, and syntax highlighting
- **Legal Pages** — Auto-generated Privacy Policy and Terms of Service from config
- **SEO Optimized** — Open Graph, Twitter Cards, JSON-LD structured data, sitemap, robots.txt
- **13 Google Fonts** — Pre-loaded and mapped by name for instant font switching
- **50 Lucide Icons** — Pre-loaded icon set for feature cards
- **Scroll Animations** — Subtle, Apple-style fade-in animations using Framer Motion

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **pnpm**

## Quick Start

```bash
# Clone the repo
git clone https://github.com/Ahmed-Gagan-orgs/applander.git
cd applander

# Install dependencies
pnpm install

# Option A: Auto-setup from App Store
pnpm run setup

# Option B: Manual — edit config.ts directly
# Then start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) and you'll see your landing page. Click the purple pen button (bottom-right) to open the visual editor.

## Project Structure

```
applander/
├── config.ts                  # THE single config file
├── config.example.ts          # Documented example with all options
├── scripts/setup.ts           # CLI setup script
├── src/
│   ├── app/                   # Pages: landing, privacy, terms, blog
│   ├── components/
│   │   ├── sections/          # Header, Hero, SocialProof, Screenshots,
│   │   │                      # Features, Reviews, CTA, Footer
│   │   ├── ui/                # DeviceMockup, StarRating, DownloadButton,
│   │   │                      # ParticleBackground, BlogTOC, etc.
│   │   └── editor/            # Dev-only visual editor (not in prod build)
│   ├── lib/                   # Config, theme, fonts, blog, utils
│   └── types/config.ts        # TypeScript types for the config
├── content/blog/              # Markdown blog posts
└── public/assets/             # App icon, screenshots, avatars
```

## Configuration

Everything is in `config.ts`. See `config.example.ts` for the full reference with comments.

### Theme Presets

| Preset | Description |
|--------|-------------|
| `apple-dark` | Deep blacks, blue accent, high contrast. Default. |
| `apple-light` | Pure whites, soft grays, blue accent |
| `minimal` | Near-white background, charcoal text, ultra-clean |
| `vibrant` | Dark background with colorful neon gradients |

Override any color token on top of a preset:

```typescript
theme: {
  preset: 'apple-dark',
  colors: {
    primary: '#FF6B35',  // Override just the primary
  },
}
```

### Available Fonts

Inter, DM Sans, Space Grotesk, Poppins, Raleway, Montserrat, Playfair Display, Outfit, Sora, Plus Jakarta Sans, Manrope, Geist, Geist Mono

### Available Icons (for features)

`smartphone`, `star`, `shield`, `zap`, `heart`, `bell`, `clock`, `camera`, `chart-bar`, `globe`, `lock`, `palette`, `settings`, `share`, `sparkles`, `target`, `trophy`, `users`, `wifi`, `download`, `eye`, `file`, `flame`, `gift`, `headphones`, `image`, `layers`, `layout`, `mail`, `map`, `message`, `mic`, `moon`, `music`, `pen`, `percent`, `refresh`, `search`, `send`, `sun`, `tag`, `trending`, `upload`, `volume`, `wand`, `battery`, `book`, `calendar`, `check`, `cloud`

## CLI Setup

```bash
pnpm run setup
```

The setup wizard will:
1. Ask for your Apple App Store URL
2. Ask for your Google Play URL (optional)
3. Let you pick a theme preset
4. Auto-fetch app name, description, icon, screenshots, ratings, and reviews
5. Download all assets to `public/assets/`
6. Generate a pre-filled `config.ts`

## Dev Editor

In development mode (`pnpm dev`), a purple pen button appears at the bottom-right. Click it to open the visual editor panel with tabs for:

- **Content** — Edit hero headline, subheadline, app info, footer, SEO
- **Theme** — Switch presets, customize all colors with color pickers, border radius
- **Images** — Pick app icon, screenshots, OG image from local assets. Upload new images
- **Features** — Add, edit, remove feature cards
- **Reviews** — Add, edit, remove reviews with star rating picker
- **Social Proof** — Edit ratings and review counts
- **Setup** — Paste App Store URL and auto-fill everything from the browser
- **Effects** — Toggle particles, connecting lines, mouse interaction

Hit the green **Save** button to write all changes back to `config.ts`.

The editor is completely excluded from production builds.

## Blog

Drop markdown files into `content/blog/`:

```markdown
---
title: "Your Post Title"
date: "2024-03-20"
excerpt: "A short description for the listing page."
---

## Your Content Here

Write your blog post in markdown...
```

Blog posts get:
- Auto-generated table of contents (right sidebar)
- Scroll progress indicator (top bar)
- Responsive prose styling

## Building for Production

```bash
pnpm build
```

## License

MIT
