# Mahnoor Zaffar — Portfolio

Production portfolio for **Mahnoor Zaffar**, Senior AI Engineer and AI Solutions Architect.

**Live:** [www.mahnoorzaffar.dev](https://www.mahnoorzaffar.dev)

> **v2.1.0** — Repositioned around production AI architecture, systems delivery, and technical leadership.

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
                             # case studies, writing, leadership, stack, contact
```

**Guiding principles:**
- **Content decoupled from presentation** — all text lives in `src/content/site.ts`
- **Single source of truth** — design tokens in `src/styles/index.css`, motion in `lib/anime.ts`
- **Progressive enhancement** — content visible without JS; animations respect `prefers-reduced-motion`
- **Mobile-first + fluid** — `clamp()` type scale, responsive utilities over fixed pixels

## Key Features

| Feature | Details |
|---|---|
| **Featured engineering work** | CuePilot and Tayari.ai surfaced first with direct, inspectable evidence |
| **Merged upstream work** | Verified contribution highlights linked directly to merged pull requests |
| **Career evolution** | Four chapters from backend foundations to AI leadership |
| **AI architecture UI** | Industrial dark interface with amber and cyan system signals |
| **Architecture records** | Ownership, constraints, topology, decision tradeoffs, evidence, and impact for four flagship systems |
| **Field Notes** | A live feed of the four latest Hashnode articles, with resilient local fallback content |
| **Leadership principles** | The operating practices behind architecture and delivery |
| **Skill explorer** | Interactive capability layers with staggered reveal |
| **Contact form** | Serverless email via Web3Forms (delivers to inbox directly) |
| **Resume download** | Current résumé served from `public/resume.pdf` |
| **Accessible dark theme** | WCAG AA palette with reduced motion support |
| **Analytics** | Typed PostHog events, autocapture, session recording, and heatmaps |
| **SEO** | JSON-LD Person + WebSite schema, OG tags, sitemap, robots.txt |

## Selected Case Studies

- **CuePilot** — resilient desktop AI with hybrid retrieval and measured streaming performance
- **Tayari.ai** — real-time, context-aware technical interview practice
- **ContainerOps AI** — governed AI-assisted container operations and recovery workflows
- **LinkedKraft** — multilingual voice modelling and account-safe LinkedIn publishing

## Content Editing

Profile copy, career chapters, capabilities, case studies, articles, skills, and social links live in [`src/content/site.ts`](src/content/site.ts). Content can be updated without changing component code:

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

PostHog uses a typed 13-event schema for the visitor journey:

| Event | Captures |
|---|---|
| `portfolio_view` | Site load + UTM parameters |
| `section_view` | Which sections visitors see (hero, evolution, capabilities, etc.) |
| `project_view` | Case-study impressions |
| `case_study_click` | Case-study repository and product visits |
| `article_click` | Hashnode article and archive visits |
| `github_click` / `demo_click` | Repository, archive, and demo clicks by location |
| `contact_click` | Contact interaction by source |
| `contact_form_sent` | Successful form submissions |
| `resume_download` | Resume downloads |
| `linkedin_click` | LinkedIn profile visits |
| `skill_category_click` | Skill category interactions |
| `back_to_top` | Scroll engagement |

Link and button autocapture, privacy-masked session recordings, heatmaps, and scroll depth are proxied through the portfolio domain using Vercel rewrites. Contact form values are excluded from analytics.

## Performance

- **Latest production build:** 502 KB JS (165 KB gzipped), 44 KB CSS (10 KB gzipped)
- **Fonts:** Self hosted Oxanium, IBM Plex Sans, and JetBrains Mono, no third party CDN
- **Social preview:** Generated locally with Sharp and served as a static optimized PNG
- **Caching:** 1-year immutable headers for assets via Vercel config
- **Responsive verification:** No horizontal page overflow in a true 390px mobile viewport
- **Quality gates:** 19 tests, TypeScript build, ESLint, and production bundling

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
| `npm run make:og` | Regenerate social share card |

---

© Mahnoor Zaffar. All rights reserved.
