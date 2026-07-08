# Nayan Yadav — Portfolio

A premium, Apple-inspired personal portfolio. Dark theme, glassmorphism, Framer Motion animations, and a red/yellow/blue accent system.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Folder structure

```
nayan-portfolio/
├── app/
│   ├── globals.css        # Theme, utilities (glass, gradients, grid), a11y styles
│   ├── layout.tsx         # Fonts, SEO metadata, JSON-LD, skip link
│   ├── page.tsx           # Composes all sections
│   ├── icon.svg           # Favicon
│   ├── robots.ts          # robots.txt
│   └── sitemap.ts         # sitemap.xml
├── components/
│   ├── BackgroundFX.tsx   # Aurora orbs + grid (pure CSS, GPU-friendly)
│   ├── Navbar.tsx         # Glass nav, scroll-aware, mobile menu
│   ├── Preloader.tsx      # Loading animation
│   ├── sections/
│   │   ├── Hero.tsx       # Staggered headline, CTAs, scroll cue
│   │   ├── About.tsx      # Bio + principle cards
│   │   ├── Skills.tsx     # Grouped skill cards with glow hovers
│   │   ├── Projects.tsx   # Premium cards w/ cursor-follow glow
│   │   ├── Mission.tsx    # Large gradient statement
│   │   ├── Timeline.tsx   # Animated vertical timeline
│   │   ├── Contact.tsx    # Email CTA, copy button, social placeholders
│   │   └── Footer.tsx
│   └── ui/
│       ├── Reveal.tsx     # Scroll-reveal wrapper (reduced-motion aware)
│       └── SectionHeading.tsx
├── lib/
│   └── data.ts            # All content: bio, skills, projects, timeline
├── tailwind.config.ts
├── next.config.mjs
├── postcss.config.mjs
└── tsconfig.json
```

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
# → http://localhost:3000
```

## Build for production

```bash
npm run build
npm run start   # serve the production build
```

## Customizing

- All content (bio, skills, projects, timeline entries, email) lives in `lib/data.ts`.
- Timeline entries are editable placeholders — adjust years and milestones freely.
- Future social links: replace the placeholder tiles in `components/sections/Contact.tsx`.
- Update `site.url` in `lib/data.ts` to your real domain for correct SEO/sitemap output.
