# Architecture Research

**Domain:** Animation-heavy static personal portfolio site (Next.js, data-driven, GitHub Pages)
**Researched:** 2026-06-13
**Confidence:** HIGH (Next.js static export, Motion, Tailwind v4 all verified against official docs)

---

## Standard Architecture

### System Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                        BUILD TIME (next build)                    │
│                                                                    │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────────────┐ │
│  │  Data Layer  │───▶│  Page/Layout │───▶│  Static HTML/JS/CSS  │ │
│  │  src/data/   │    │  Components  │    │  out/ (deploy target) │ │
│  └──────────────┘    └──────────────┘    └──────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌──────────────────────────────────────────────────────────────────┐
│                      RUNTIME (browser)                            │
│                                                                    │
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │                     Root Layout                               │ │
│  │  (ThemeProvider, global styles, nav, scroll container)       │ │
│  └──────────────────────────────────────────────────────────────┘ │
│            │                               │                       │
│  ┌─────────▼────────┐          ┌──────────▼──────────────┐        │
│  │   Main Scroll    │          │   Project Detail View   │        │
│  │   (src/app/      │          │  (src/app/projects/     │        │
│  │    page.tsx)     │          │   [slug]/page.tsx)      │        │
│  └──────────────────┘          └─────────────────────────┘        │
│    │  Sections (in order):                                         │
│    │  ┌────────┐ ┌─────────┐ ┌──────────┐ ┌────────┐ ┌────────┐  │
│    └─▶│  Hero  │ │ About / │ │ Projects │ │ Skills │ │Contact │  │
│       │Section │ │  Exp.   │ │ Section  │ │Section │ │Section │  │
│       └────────┘ └─────────┘ └──────────┘ └────────┘ └────────┘  │
│                                                                    │
│  ─────────────────────── Animation Layer ──────────────────────── │
│  (Motion: whileInView reveals, AnimatePresence transitions,        │
│   useScroll-linked effects in Hero and section narratives)         │
└──────────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Layer |
|-----------|----------------|-------|
| `src/data/*.ts` | Typed content — projects, skills, experience, contact | Data |
| `src/types/index.ts` | TypeScript interfaces for all content schemas | Data |
| `src/app/layout.tsx` | Root layout: global styles, Nav, font loading | Shell |
| `src/app/page.tsx` | Main scroll page: assembles sections in order | Shell |
| `src/app/projects/[slug]/page.tsx` | Pre-rendered project detail pages | Shell |
| `src/components/sections/Hero.tsx` | Full-viewport intro, name, role, CTA | Section |
| `src/components/sections/About.tsx` | Bio, photo, short narrative | Section |
| `src/components/sections/Experience.tsx` | Work history timeline | Section |
| `src/components/sections/Projects.tsx` | Project card grid, links to detail pages | Section |
| `src/components/sections/Skills.tsx` | Visual tech stack / skills display | Section |
| `src/components/sections/Contact.tsx` | Email, GitHub, LinkedIn | Section |
| `src/components/ui/` | Shared atoms: Button, Tag, Card, SectionHeading | UI |
| `src/components/motion/` | Reusable animation wrappers: FadeIn, RevealOnScroll, StaggerChildren | Animation |
| `src/lib/tokens.ts` | Re-exports CSS token names as typed constants (optional) | Infra |
| `src/styles/globals.css` | `@theme` block with all design tokens, base resets | Infra |

---

## Recommended Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (fonts, global nav, metadata)
│   ├── page.tsx                # Main single-page scroll (assembles sections)
│   ├── globals.css             # @theme tokens, base styles (Tailwind v4 entry)
│   └── projects/
│       └── [slug]/
│           └── page.tsx        # Pre-rendered project detail (generateStaticParams)
├── components/
│   ├── sections/               # One file per portfolio section
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   ├── ui/                     # Reusable presentational atoms
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Tag.tsx
│   │   ├── SectionHeading.tsx
│   │   └── index.ts
│   ├── motion/                 # Animation wrapper components
│   │   ├── FadeInWhenVisible.tsx   # whileInView fade/slide reveal
│   │   ├── StaggerChildren.tsx     # Staggered list/grid reveals
│   │   └── PageTransition.tsx      # AnimatePresence page wrapper
│   └── layout/
│       ├── Nav.tsx             # Fixed nav with section highlight
│       └── Footer.tsx
├── data/                       # ALL content lives here — never in components
│   ├── projects.ts             # Project[] typed array
│   ├── skills.ts               # SkillGroup[] typed array
│   ├── experience.ts           # Experience[] typed array
│   └── contact.ts              # ContactInfo typed object
├── types/
│   └── index.ts                # All content TypeScript interfaces
└── lib/
    └── utils.ts                # Shared helpers (cn(), slug generation, etc.)

public/
├── images/
│   └── projects/               # Project screenshots (pre-optimized at import)
└── .nojekyll                   # Required: prevents GitHub Pages Jekyll processing

.github/
└── workflows/
    └── deploy.yml              # Build → upload artifact → deploy to Pages

next.config.ts                  # output: 'export', basePath, images.unoptimized
```

### Structure Rationale

- **`src/data/`:** Single edit point for all content. Sections import from here — never hardcode content inside components. Adding a project = add one object to `projects.ts`.
- **`src/types/`:** Interfaces defined once, shared by both data files and components. TypeScript enforces the content schema, catching missing fields at build time.
- **`src/components/motion/`:** Animation wrappers are extracted so section components stay declarative. `FadeInWhenVisible` wraps any child; section components don't know about Motion directly unless they need special behavior.
- **`src/components/ui/`:** Atoms built first, before sections. Sections compose from these — ensures visual consistency before any section is coded.
- **`src/styles/globals.css`:** The `@theme` block is the single source of truth for all design tokens (colors, fonts, spacing, radius, motion durations). Tailwind v4 compiles these to utility classes and CSS variables simultaneously.
- **`app/projects/[slug]/`:** Each project slug generates a static HTML file at build time via `generateStaticParams`. Direct URL access to `/projects/my-project` works on GitHub Pages without any server config because the file exists.

---

## Architectural Patterns

### Pattern 1: Typed Content Data Layer

**What:** All portfolio content is TypeScript objects in `src/data/`. Components receive typed props and render from them. No strings are hardcoded inside JSX.

**When to use:** Always — for every piece of user-visible text, every project entry, every skill, every social link.

**Trade-offs:** Slightly more setup upfront; eliminates the "forgot to update the component" maintenance failure mode permanently.

**Example:**
```typescript
// src/types/index.ts
export interface Project {
  slug: string;
  title: string;
  summary: string;         // shown on card
  description: string;     // shown on detail page
  tags: string[];
  coverImage: string;      // path relative to /public/images/projects/
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
}

// src/data/projects.ts
import type { Project } from '@/types';

export const projects: Project[] = [
  {
    slug: 'my-app',
    title: 'My App',
    summary: 'A tool that does X.',
    description: 'Full markdown or longer text...',
    tags: ['React', 'TypeScript'],
    coverImage: '/images/projects/my-app.jpg',
    liveUrl: 'https://...',
    featured: true,
  },
];
```

### Pattern 2: whileInView Section Reveals

**What:** Each section and its key content blocks animate in using Motion's `whileInView` with `viewport={{ once: true }}`. A shared `FadeInWhenVisible` wrapper handles the common case.

**When to use:** Default reveal pattern for all sections. Apply to section headings, cards, timeline entries, and skill items.

**Trade-offs:** Very low overhead — Motion uses a pooled IntersectionObserver under the hood, not one per element. `once: true` prevents re-animation on scroll-up, which is the expected behavior for portfolio sections.

**Example:**
```typescript
// src/components/motion/FadeInWhenVisible.tsx
'use client';
import { motion } from 'motion/react';

interface Props {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

export function FadeInWhenVisible({ children, delay = 0, direction = 'up' }: Props) {
  const offset = direction === 'up' ? { y: 24 } : direction === 'left' ? { x: -24 } : { x: 24 };
  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

### Pattern 3: useScroll for Hero Parallax

**What:** The Hero section uses `useScroll` + `useTransform` to drive depth effects (text shifting, opacity fade) as users scroll past it. This is the single "wow" moment of scroll-linked animation — reserved for hero only to avoid overuse.

**When to use:** Hero section. Optionally, section-level progress indicators. Not for every section (use `whileInView` there instead).

**Trade-offs:** Motion v12+ uses native `ScrollTimeline` when available (hardware-accelerated at 120fps). Falls back to JS. Keep scroll-linked transform values limited to `opacity`, `transform`, and `filter` properties for GPU acceleration.

**Example:**
```typescript
// src/components/sections/Hero.tsx (excerpt)
'use client';
import { useScroll, useTransform, motion } from 'motion/react';
import { useRef } from 'react';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={ref} className="relative h-screen flex items-center">
      <motion.div style={{ opacity, y }}>
        {/* hero content rendered from data */}
      </motion.div>
    </section>
  );
}
```

### Pattern 4: Static Pre-rendered Project Detail Pages

**What:** Project detail pages live at `/projects/[slug]`. `generateStaticParams` reads `src/data/projects.ts` at build time and emits one HTML file per project. This is the correct approach under `output: 'export'` — no dynamic routing allowed.

**When to use:** Any content that needs its own URL (projects). Replaces the "modal overlay" pattern, which breaks deep linking.

**Trade-offs:** Each project gets a real URL and is directly shareable/indexable. Small cost: build emits one HTML file per project. With `dynamicParams = false`, unknown slugs return 404 cleanly.

**Example:**
```typescript
// src/app/projects/[slug]/page.tsx
import { projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export const dynamicParams = false;

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find(p => p.slug === params.slug)!;
  return <ProjectDetailLayout project={project} />;
}
```

### Pattern 5: Design Tokens via Tailwind v4 @theme

**What:** All visual constants (colors, font families, spacing scale, border radius, animation durations) are defined once in `globals.css` using the Tailwind v4 `@theme` directive. Tailwind compiles them to both utility classes and CSS variables.

**When to use:** Define the complete token set in Phase 1 (Design System) before any section components are built.

**Trade-offs:** Single source of truth eliminates duplicated values. Changing the accent color is one line. CSS variables are accessible outside Tailwind classes (inline styles, JS). Requires Tailwind v4 — verify `@tailwindcss/vite` or `@tailwindcss/postcss` are used, not the legacy `tailwindcss` v3 config.

**Example:**
```css
/* src/app/globals.css */
@import "tailwindcss";

@theme {
  /* Brand palette */
  --color-background: oklch(0.12 0.02 260);
  --color-surface:    oklch(0.16 0.02 260);
  --color-accent:     oklch(0.72 0.20 210);    /* electric blue/cyan glow */
  --color-accent-dim: oklch(0.55 0.16 210);
  --color-text:       oklch(0.95 0.01 260);
  --color-muted:      oklch(0.60 0.01 260);

  /* Typography */
  --font-display: var(--font-geist-sans), system-ui, sans-serif;
  --font-mono:    var(--font-geist-mono), monospace;

  /* Motion tokens */
  --duration-fast:   150ms;
  --duration-base:   300ms;
  --duration-slow:   500ms;
  --ease-out-expo:   cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## Data Flow

### Content → Rendered Section

```
src/data/projects.ts (Project[])
    │
    │  static import at build time
    ▼
src/app/page.tsx
    │  passes typed props
    ▼
src/components/sections/Projects.tsx
    │  maps over projects array
    ▼
<ProjectCard project={project} />        ← presentational, no data fetching
    │
    ▼
Rendered HTML (card with cover image, title, tags, link to /projects/[slug])
```

### Animation Data Flow

```
Scroll position (browser)
    │
    │  Motion ScrollTimeline / IntersectionObserver
    ▼
Motion values (opacity, y, x — MotionValue<number>)
    │
    │  useTransform / whileInView
    ▼
Inline style overrides on motion.div (GPU-composited, no layout recalc)
    │
    ▼
60-120fps transforms (opacity + transform only — no width/height/top/left)
```

### Build-time Route Generation

```
src/data/projects.ts
    │
    │  generateStaticParams() reads at next build
    ▼
[{ slug: 'project-a' }, { slug: 'project-b' }, ...]
    │
    │  Next.js static export
    ▼
out/projects/project-a/index.html
out/projects/project-b/index.html
    │
    │  GitHub Actions uploads out/ as artifact
    ▼
GitHub Pages CDN serves each file at its URL
```

### GitHub Pages Deploy Pipeline

```
git push → main
    │
    ▼
GitHub Actions: .github/workflows/deploy.yml
    │  1. actions/checkout
    │  2. actions/setup-node (Node 20)
    │  3. npm ci
    │  4. NEXT_PUBLIC_BASE_PATH=/<repo> npx next build
    │  5. touch out/.nojekyll   (disables Jekyll processing)
    │  6. actions/upload-pages-artifact (path: out/)
    │  7. actions/deploy-pages
    ▼
https://<user>.github.io/<repo>/   (live)
```

**Critical next.config.ts settings for GitHub Pages:**
```typescript
const nextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  images: {
    unoptimized: true,   // required — no server runtime for optimization
  },
  trailingSlash: true,   // generates index.html per route, safer on static hosts
};
```

---

## Build Order (Phase Dependencies)

This is the critical dependency chain — each layer must exist before the next can be built correctly:

```
1. TYPES & DATA LAYER
   src/types/index.ts  +  src/data/*.ts
        │
        │ (TypeScript schema enforced at all downstream steps)
        ▼
2. DESIGN SYSTEM
   globals.css @theme tokens  +  src/components/ui/ atoms
        │
        │ (tokens and atoms consumed by all section components)
        ▼
3. ANIMATION SYSTEM
   src/components/motion/ wrappers
        │
        │ (wrappers used inside every section)
        ▼
4. SECTION COMPONENTS (can be parallelized once 1-3 exist)
   Hero → About/Experience → Projects → Skills → Contact
        │
        │ (sections assembled in page.tsx)
        ▼
5. ROUTING & NAVIGATION
   app/projects/[slug]/page.tsx  +  Nav.tsx
        │
        │ (requires section slugs and project data to exist)
        ▼
6. BUILD PIPELINE
   next.config.ts basePath/assetPrefix  +  .github/workflows/deploy.yml
        │
        ▼
   GitHub Pages deploy verified
```

---

## Integration Points

### Internal Boundaries

| Boundary | Communication | Rule |
|----------|---------------|------|
| `src/data/` → sections | Direct TypeScript import | Data flows one way: data → component, never the reverse |
| `src/types/` → data + components | Direct import | Both sides import same interface; TypeScript enforces contract |
| Section components → Motion wrappers | Component composition | Sections wrap children in `FadeInWhenVisible`; don't embed Motion directly in sections unless scroll-linked |
| Section components → UI atoms | Component composition | Sections never re-implement atoms; always import from `src/components/ui/` |
| `page.tsx` → sections | Props passed down | `page.tsx` imports data, passes as props — it is the data orchestration point for the main page |
| `[slug]/page.tsx` → project data | `generateStaticParams` + direct import | Detail pages read from the same `projects.ts` as the card grid |

### External Boundaries

| Service | Integration | Notes |
|---------|-------------|-------|
| GitHub Pages | Static file serving from `out/` | No server, no API; all content baked at build time |
| GitHub Actions | `actions/upload-pages-artifact` + `actions/deploy-pages` | Official GH-provided actions; use `pages` environment with write permission |
| Google Fonts / local fonts | `next/font` at layout level | Fonts loaded once in `app/layout.tsx`; variables passed via CSS custom properties into `@theme inline` |

---

## Anti-Patterns

### Anti-Pattern 1: Hardcoding Content in Components

**What people do:** Write `<h2>Senior Developer</h2>` directly in `Hero.tsx` or hardcode project titles inside JSX.

**Why it's wrong:** Every content update requires a component edit. You lose the ability to validate content with TypeScript. Violates the core portfolio requirement of data-file-driven content.

**Do this instead:** All user-visible strings come from `src/data/`. If it's text the portfolio owner might want to change, it belongs in a data file.

### Anti-Pattern 2: Animating Layout Properties

**What people do:** Animate `width`, `height`, `top`, `left`, `margin`, or `padding` in Motion or CSS transitions.

**Why it's wrong:** Layout property animations force browser layout recalculations on every frame — causes jank, especially on mobile. Destroys the "smooth" design requirement.

**Do this instead:** Animate only `transform` (translate, scale, rotate) and `opacity`. These are GPU-composited and run off the main thread. Motion's Web Animations API / ScrollTimeline engine handles them at 120fps when available.

### Anti-Pattern 3: Using Dynamic Routes Without generateStaticParams

**What people do:** Create `app/projects/[slug]/page.tsx` and assume it will work on GitHub Pages without `generateStaticParams`.

**Why it's wrong:** Under `output: 'export'`, Next.js requires ALL dynamic route params to be enumerated at build time. A missing `generateStaticParams` causes a build error, or missing pages at runtime.

**Do this instead:** Export `generateStaticParams` that reads from `src/data/projects.ts` and returns all slugs. Export `dynamicParams = false` so unknown slugs return 404 cleanly rather than a blank page.

### Anti-Pattern 4: Animating Too Many Elements Simultaneously

**What people do:** Wrap every element on the page in `motion.div` with `whileInView`, including deeply nested items inside already-animating parents.

**Why it's wrong:** While Motion's IntersectionObserver is pooled, having hundreds of active observers simultaneously and stacking animation chains creates visual chaos and slightly elevated CPU during scroll.

**Do this instead:** Apply `whileInView` at the section level and use `staggerChildren` in the `variants` prop for child items. One observer per section, children stagger from a parent trigger.

### Anti-Pattern 5: Skipping the basePath / assetPrefix Config

**What people do:** Build and deploy without setting `basePath` and `assetPrefix`, then wonder why all assets 404 on GitHub Pages.

**Why it's wrong:** GitHub Pages serves your site at `https://<user>.github.io/<repo-name>/`. Without `basePath`, Next.js emits links as `/` — which hits `https://<user>.github.io/` (missing the repo prefix) and 404s.

**Do this instead:** Set both `basePath` and `assetPrefix` from an environment variable injected in the GitHub Actions workflow. For a custom domain (apex), both can remain empty strings.

---

## Scaling Considerations

This is a personal portfolio — scaling in the traditional sense is not a concern. The relevant "scaling" axis is content volume and build-time growth.

| Content Scale | Impact | Approach |
|---------------|--------|----------|
| 5-20 projects | Zero impact | Current architecture handles this trivially |
| 20-100 projects | Build time increases slightly | `generateStaticParams` still fast; consider adding a filter/search UI using client-side filtering of the data array |
| 100+ projects | Build time noticeable | Unlikely for a personal portfolio; if reached, consider moving to Astro for content-collection performance |

---

## Sources

- [Next.js Static Exports — Official Docs](https://nextjs.org/docs/app/guides/static-exports) — verified 2026-03-03
- [Next.js generateStaticParams — Official Docs](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)
- [Motion for React — Official Docs](https://motion.dev/docs/react)
- [Motion Scroll Animations — Official Docs](https://motion.dev/docs/react-scroll-animations)
- [Tailwind CSS v4 Theme Variables — Official Docs](https://tailwindcss.com/docs/theme)
- [Tailwind CSS v4.0 Release — Official Blog](https://tailwindcss.com/blog/tailwindcss-v4)
- [Deploying Next.js to GitHub Pages — Onur Altuntaş, Medium 2025](https://medium.com/@onuraltuntasbusiness_99398/deploying-a-static-next-js-site-to-github-pages-the-right-way-in-2025-3337d88fb84c)
- [gregrickaby/nextjs-github-pages — Reference implementation](https://github.com/gregrickaby/nextjs-github-pages)

---
*Architecture research for: Animation-heavy static personal portfolio (Next.js + Motion + Tailwind v4)*
*Researched: 2026-06-13*
