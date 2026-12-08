# Mahnoor Zaffar — Portfolio

Production grade personal portfolio for **Mahnoor Zaffar**, Senior AI Engineer and AI Solutions Architect.

**Live:** [www.mahnoorzaffar.dev](https://www.mahnoorzaffar.dev)

> **v2.1.0** — Repositioned around AI architecture, systems delivery, and technical leadership.

---

## Quick Start

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build → dist/
npm test             # vitest run
```

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 + TypeScript (strict) |
| **Build** | Vite 6 |
| **Styling** | Tailwind CSS 3 (token-driven config) |
| **Animation** | anime.js v4 (progressive enhancement) |
| **Analytics** | PostHog (proxied through own domain) |
| **Contact** | Web3Forms (serverless email delivery) |
| **Deployment** | Vercel (edge network + SPA routing) |
| **Testing** | Vitest + React Testing Library |

## Architecture

**Feature-based structure** — each page section is a self-contained module under `src/features/`, composed by `App.tsx`. Cross-cutting concerns are isolated:

```
src/
├── main.tsx                 # Entry point + PostHog init
├── App.tsx                  # Section composition
├── content/site.ts          # All copy and data, the single source of truth
├── lib/
│   ├── anime.ts             # Animation utilities + reduced-motion guard
│   └── posthog.ts           # Analytics config + event schema
├── hooks/
│   └── useTrackInView.ts    # IntersectionObserver → fire once on scroll
├── components/              # Shared UI primitives
└── features/                # Hero, career evolution, AI capabilities,
                             # systems, leadership, stack, and contact
```

**Guiding principles:**
- **Content decoupled from presentation** — all text lives in `src/content/site.ts`
- **Single source of truth** — design tokens in `src/styles/index.css`, motion in `lib/anime.ts`
- **Progressive enhancement** — content visible without JS; animations respect `prefers-reduced-motion`
- **Mobile-first + fluid** — `clamp()` type scale, responsive utilities over fixed pixels

## Key Features

| Feature | Details |
|---|---|
| **Career evolution** | Four chapters from backend foundations to AI leadership |
| **AI architecture UI** | Industrial dark interface with amber and cyan system signals |
| **Skill explorer** | Interactive capability layers with staggered reveal |
| **Project cards** | Viewport-tracked impressions, GitHub/demo click analytics |
| **Contact form** | Serverless email via Web3Forms (delivers to inbox directly) |
| **Resume download** | Button in hero — drop PDF in `public/resume.pdf` |
| **Accessible dark theme** | WCAG AA palette with reduced motion support |
| **Analytics** | 12 custom events + autocapture + session recording + heatmaps |
| **SEO** | JSON-LD Person + WebSite schema, OG tags, sitemap, robots.txt |

## Content Editing

All copy, projects, skills, and social links are in [`src/content/site.ts`](src/content/site.ts). Change text, add a project, or update a link without touching component code:

```ts
// src/content/site.ts
export const profile = {
  firstName: "Mahnoor",
  lastName: "Zaffar",
  role: "Senior AI Engineer & AI Solutions Architect",
  email: "1999mahnoor@gmail.com",
  resumeUrl: "/resume.pdf",
};
```

## Analytics

PostHog tracks the full visitor funnel through 11 custom events:

| Event | Captures |
|---|---|
| `portfolio_view` | Site load + UTM parameters |
| `section_view` | Which sections visitors see (hero, evolution, capabilities, etc.) |
| `project_view` | Project card impressions |
| `github_click` / `demo_click` | External link clicks by location |
| `contact_click` | Contact interaction by source |
| `contact_form_sent` | Successful form submissions |
| `resume_download` | Resume downloads |
| `linkedin_click` | LinkedIn profile visits |
| `skill_category_click` | Skill category interactions |
| `back_to_top` | Scroll engagement |

Plus autocapture, session recordings, heatmaps, and scroll depth — all proxied through the own domain to bypass ad blockers.

## Performance

- **Bundle:** ~476 KB JS (158 KB gzipped), 40 KB CSS (10 KB gzipped)
- **Fonts:** Self hosted Oxanium, IBM Plex Sans, and JetBrains Mono, no third party CDN
- **Images:** AVIF/WebP/JPG `<picture>` with explicit dimensions (zero CLS)
- **Caching:** 1-year immutable headers for assets via Vercel config
- **Lighthouse:** Accessibility 100

## Deployment

Deployed on **Vercel** with custom domain `www.mahnoorzaffar.dev`.

**Config:** [`vercel.json`](vercel.json)
- SPA routing (all paths → `index.html`)
- PostHog proxy rewrites (`/ingest/*` → `us.i.posthog.com`)
- Long-lived cache headers for assets

**DNS:** `CNAME` points to Vercel.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type-check + production build |
| `npm run preview` | Serve production build locally |
| `npm run lint` | ESLint (zero warnings) |
| `npm run format` | Prettier |
| `npm test` | Vitest suite |
| `npm run test:watch` | Vitest watch mode |
| `npm run optimize:images` | Regenerate portrait variants |
| `npm run make:og` | Regenerate social share card |
| `npm run make:thumbs` | Regenerate project thumbnails |

---

© Mahnoor Zaffar. All rights reserved.
