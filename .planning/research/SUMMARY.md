# Project Research Summary

**Project:** Revised Portfolio
**Domain:** Animation-heavy, fully static, data-file-driven personal developer portfolio — GitHub Pages
**Researched:** 2026-06-13
**Confidence:** HIGH

---

## Research Note: Framework Divergence

The four researchers used different assumed stacks. STACK.md performed a comparative analysis and recommends **Astro 6** as the authoritative framework choice. ARCHITECTURE.md and parts of PITFALLS.md assumed **Next.js static export** and occasionally referenced Vite config directly. This summary resolves the divergence in favor of STACK.md's recommendation throughout.

**Translation key for architecture and pitfall guidance:**
- `generateStaticParams` → `getStaticPaths()` (Astro equivalent)
- `next.config.ts` `output: 'export'` + `basePath`/`assetPrefix` → `astro.config.mjs` `output: 'static'` + `site`/`base`
- `vite.config.ts base` references → `astro.config.mjs` `base` key (same concern, different file)
- `'use client'` directive → not needed; Astro components are static by default; React islands use `client:*` directives
- `src/app/` Next.js App Router structure → `src/pages/` Astro file-based routing
- `src/data/*.ts` typed arrays → Astro Content Collections in `src/content/` with Zod schema in `src/content.config.ts`
- `src/components/motion/` wrappers → same pattern, but as `.tsx` React islands with `client:*` directives

All architectural principles (typed data layer, one-way data flow, component composition, animation separation) apply directly to Astro.

---

## Executive Summary

This is a dark-futuristic, animation-rich personal developer portfolio deployed as a fully static site on GitHub Pages. The expert approach treats it as a content-first static site where all data lives in typed files, HTML is pre-rendered at build time for every route (eliminating GitHub Pages routing problems entirely), and JavaScript is shipped only where interactivity genuinely requires it. Astro 6's Islands architecture is the canonical answer: static `.astro` components for the page shell and sections, React islands only for interactive elements (animated cards, expand/collapse views), with GSAP handling all scroll-driven sequencing and Motion (`motion/react`) handling React component state transitions.

The recommended stack is Astro 6 + React 19 islands + TypeScript + Tailwind CSS v4 (via Vite plugin, not the deprecated `@astrojs/tailwind` integration) + GSAP 3.15 with ScrollTrigger and SplitText (now fully free) + Motion 12 + Lenis for smooth scroll inertia. This combination achieves sub-12 KB JavaScript bundles for static sections, frame-accurate scroll animations, and declarative layout transitions on interactive islands — without the 247 KB Next.js baseline or Three.js 600 KB overhead that the project brief explicitly excludes. All content is driven from Astro Content Collections with Zod schemas, making every field type-safe at build time.

The highest-risk area is the animation system. Research shows portfolios routinely fail by adding animations incrementally until the cumulative experience becomes disorienting — NNGroup data ties scroll-triggered text delays directly to bounce rate increases. The counter-measure is architectural: establish an animation budget and a `prefers-reduced-motion` fallback system before any section is built, not retrofitted later. The second major risk is the GitHub Pages base path configuration: when the repo is not `<username>.github.io`, the `base` key in `astro.config.mjs` must be set to `/repo-name` from the first commit or all assets will 404 on deploy.

---

## Key Findings

### Recommended Stack

Astro 6 was selected over Next.js (overkill at 247 KB for a static site with no auth, API routes, or ISR requirements) and bare Vite + React SPA (no pre-rendering means broken GitHub Pages routing and poor SEO). Astro generates fully pre-rendered HTML for every route including dynamic project pages via `getStaticPaths()`, ships zero JavaScript for static sections, and has an official GitHub Actions deployment workflow (`withastro/action@v3`).

The animation stack uses a deliberate two-library split: GSAP + ScrollTrigger handles everything scroll-sequenced and time-controlled (hero entrance, section reveals, SplitText heading animations, staggered grids); Motion (`motion/react`) handles React island state transitions (project card expand/collapse via `layout` prop, `AnimatePresence` on detail view enter/exit, hover springs). Lenis provides smooth scroll inertia and bridges to GSAP via `lenis.on('scroll', ScrollTrigger.update)`. GSAP is now 100% free including all premium plugins (Webflow acquisition, April 2025).

**Core technologies:**
- **Astro 6.4.6**: Framework, static output, file-based routing, Content Collections — zero JS by default, Islands for React where needed
- **React 19** (via `@astrojs/react`): Interactive islands only — project cards, expand views, nav state
- **TypeScript 5.x**: Type safety; Content Collections auto-generate interfaces from Zod schemas
- **Tailwind CSS 4.3.0**: Utility styling via `@tailwindcss/vite` plugin in `astro.config.mjs` — NOT the deprecated `@astrojs/tailwind` integration
- **GSAP 3.15.0 + ScrollTrigger + SplitText**: All scroll-driven and time-sequenced animations, fully free
- **Motion 12.40.0** (`motion/react`): React island state transitions, layout animations, AnimatePresence
- **Lenis 1.3.23**: Smooth scroll inertia, bridges to GSAP ScrollTrigger
- **Bricolage Grotesque + Inter** (variable, self-hosted via Fontsource): Display and body typography

**Critical installation notes:**
- Do NOT run `npx astro add tailwind` — installs the deprecated v3 integration
- Use unscoped `lenis` package, not `@studio-freight/lenis` (deprecated)
- Use `motion` package with `import { motion } from 'motion/react'`, not `framer-motion`
- Use `gsap` package (unscoped), not `gsap-trial`

### Expected Features

**Must have (table stakes — v1 launch):**
- Hero section: name, title, animated entrance — immediate identity
- Projects section: 4-6 curated cards (image, title, tech tags, description, links)
- About section: bio, photo/avatar
- Skills section: grouped icon grid (Frontend / Backend / DevOps categories, not progress bars)
- Experience timeline: 3+ entries, scroll-revealed
- Contact section: email with copy-to-clipboard, GitHub, LinkedIn
- Scroll-driven section reveals: staggered fade-up via GSAP ScrollTrigger
- Mobile responsiveness: mobile-first, tested at 320px/768px/1280px, real iOS Safari
- SEO basics: `<title>`, `<meta name="description">`, canonical, Open Graph meta
- `prefers-reduced-motion` support: built into animation system from the start, not retrofitted

**Should have (competitive — v1.x polish pass):**
- Project detail / expand views: pre-rendered routes at `/projects/[slug]` via `getStaticPaths()`
- Text split / character reveal on hero heading and section titles (GSAP SplitText)
- Preloader entrance animation: brief, skipped on repeat visits via `sessionStorage` flag
- Glow / gradient accent system: 1-2 accent colors, applied sparingly
- Section transition dividers: gradient fades or angled cuts between sections
- JSON-LD Person + ProfilePage schema
- Keyboard navigation + visible `:focus-visible` rings
- Per-project Open Graph meta on detail pages

**Defer (v2+):**
- Blog / writing section: significant content maintenance burden
- Dark/light mode toggle: doubles design surface, contradicts dark-futuristic brief
- Page transition animations between main page and detail views

**Anti-features (explicitly not building):**
- Skill progress bars / percentages (arbitrary, undermines credibility)
- Contact form with backend (incompatible with static hosting)
- Particle / canvas backgrounds (GPU cost, conflicts with scroll animations)
- 3D / WebGL / Three.js (explicitly out of scope, 600 KB+ payload)
- Custom cursor / cursor trail (accessibility harm, out of scope)

### Architecture Approach

The architecture follows a strict layered dependency chain: typed content schema first, then design tokens, then animation system, then section components, then routing and navigation, then the deployment pipeline. All content lives in Astro Content Collections with Zod schemas; components receive typed props and never hardcode user-visible strings. Data flows one direction: content collections → page → section components.

**Major components (Astro structure):**
1. **Content Collections** (`src/content/` + `src/content.config.ts`) — typed data source for all projects, experience, skills; Zod schemas auto-generate TypeScript interfaces
2. **Design token layer** (`src/styles/globals.css` `@theme` block) — single source of truth for all colors, typography, spacing, motion durations
3. **Animation system** (`src/components/motion/`) — React island wrappers (FadeInWhenVisible, StaggerChildren) + GSAP initialization in Astro layout `<script>` block + Lenis bootstrap
4. **Section components** (`src/components/sections/`) — one `.astro` file per section; static by default, React islands only where interaction is needed
5. **UI atoms** (`src/components/ui/`) — Button, Card, Tag, SectionHeading; built before sections
6. **Page routing** (`src/pages/`) — `index.astro` assembles sections; `src/pages/projects/[slug].astro` pre-renders one HTML file per project via `getStaticPaths()`
7. **Deployment pipeline** (`.github/workflows/deploy.yml` using `withastro/action@v3`) — `astro.config.mjs` `site` + `base` configured correctly from the first push

**Key patterns:**
- Animate only `transform` and `opacity` — GPU-composited, no layout recalculation, no jank
- GSAP initialized in layout `<script>` blocks; Lenis initialized once and feeds `ScrollTrigger.update`
- `prefers-reduced-motion` handled at the animation wrapper level, not per-component

### Critical Pitfalls

1. **Animation overload** — Animations added incrementally until the page becomes disorienting; NNGroup data links scroll-triggered text delays to bounce rate increases. Prevent with an animation budget (max 2-3 animated elements visible simultaneously) established in the design system phase, before any section is built.

2. **GitHub Pages base path misconfiguration** — `astro.config.mjs` `base` key left unset for a project-page repo causes all assets to 404 on deploy (invisible in dev). Set `base: '/repo-name'` from the first commit; verify with a live URL smoke test after first deploy.

3. **`prefers-reduced-motion` retrofitted** — Recovery cost is HIGH. Build the reduced-motion branch into animation system wrappers from the start: elements must be in their final visible state when reduced-motion is active, never stuck at `opacity: 0`.

4. **CSS glow/blur repaint cost** — `backdrop-filter: blur()` and animated `box-shadow` on cards cause paint storms on mid-range hardware. Use opacity-animated `::before`/`::after` pseudo-elements for glows; limit `backdrop-filter` to one overlay element; never animate `box-shadow` directly.

5. **Font CLS (Cumulative Layout Shift)** — Display font swap causes heading area to jump on load. Self-host via Fontsource (already in stack), use `font-display: optional` for display headings, preload the above-the-fold WOFF2 file.

6. **Content staleness** — Portfolio ships and never gets updated. Mitigate at schema design time with flat, low-friction Content Collection schemas and a README showing the exact diff to add a new project.

---

## Implications for Roadmap

The critical insight from combined research: **foundation layers block section work**. A section component cannot be correctly built without its data schema, cannot be correctly styled without design tokens, and cannot be correctly animated without an animation system that includes the `prefers-reduced-motion` fallback. The build order is not optional — it directly maps to the pitfall recovery costs identified in PITFALLS.md.

### Phase 1: Foundation — Project Scaffold, Config, and Deploy Pipeline

**Rationale:** The deployment configuration is invisible in dev but breaks immediately on GitHub Pages. Verifying a live deploy at phase 1 means every subsequent phase can deploy incrementally and catch regressions early. This is the single highest-leverage risk mitigation in the project.

**Delivers:** Working Astro 6 project, all dependencies installed, `astro.config.mjs` with correct `site` and `base`, GitHub Actions workflow deploying to Pages, `.nojekyll`, empty index page confirming assets load at the live URL.

**Addresses:** GitHub Pages base path pitfall (Pitfall 2), SSG choice eliminating SEO invisibility (Pitfall 9)

### Phase 2: Data Layer and Design System

**Rationale:** All section components depend on both the data schema and the design tokens. Building either after sections means retrofitting — the most expensive failure mode in a typed, data-driven architecture.

**Delivers:** Astro Content Collections schemas (projects, experience, skills) with Zod, auto-generated TypeScript interfaces; complete `@theme` token block (colors, typography, spacing, motion durations); UI atom components; font loading with CLS mitigation.

**Addresses:** Content staleness via low-friction schema (Pitfall 8), Font CLS (Pitfall 5), hardcoded-content anti-pattern

### Phase 3: Animation System

**Rationale:** `prefers-reduced-motion` support wired into the animation system here — not retrofitted after all sections exist (PITFALLS.md rates recovery cost as HIGH). GSAP and Lenis initialization belongs in the layout at this phase, before any section uses them.

**Delivers:** Lenis initialized in Astro layout `<script>` block and wired to `ScrollTrigger.update`; React island animation wrappers (`FadeInWhenVisible`, `StaggerChildren`) with `useReducedMotion` hook integrated; animation budget documented.

**Addresses:** Animation overload (Pitfall 1), `prefers-reduced-motion` (Pitfall 7), animation library LCP impact (Pitfall 4)

### Phase 4: Core Sections (Hero, About, Experience, Skills, Contact)

**Rationale:** With data schema, design tokens, and animation system in place, section components can be built cleanly against real typed interfaces. Hero and About establish visual identity; Experience, Skills, and Contact complete core content. Mobile-first per section, not as a post-hoc sweep.

**Delivers:** All five core sections fully built, animated, mobile-responsive, and wired to content collection data. Scroll-driven reveals via GSAP ScrollTrigger. Experience timeline with scroll-reveal per entry. Skills grouped icon grid. Contact section with copy-to-clipboard React island.

**Addresses:** Responsive breakage (Pitfall 10 — mobile-first per section, real Safari iOS tested), CSS glow/blur repaint (Pitfall 6 — pseudo-element opacity pattern from the start)

### Phase 5: Projects Section and Detail Routes

**Rationale:** Project cards and detail pages are the portfolio's primary purpose but have the highest implementation complexity (routing, animated expand/collapse, per-page SEO). Built after the section pattern is established so cards reuse atoms and animation wrappers proven in Phase 4.

**Delivers:** Projects card grid wired to content collections; pre-rendered detail pages at `/projects/[slug]` via `getStaticPaths()`; Motion `layout` prop expand/collapse (React island); `AnimatePresence` on detail view; per-project `<title>`, `<meta name="description">`, Open Graph meta in each pre-rendered HTML file.

**Addresses:** SPA routing 404s (Pitfall 3 — `getStaticPaths()` eliminates hash routing need entirely), per-project SEO

### Phase 6: Polish — Typography Animation, Preloader, SEO, Accessibility Audit

**Rationale:** Text split animations and the preloader are high-effort, medium-payoff features that belong in a polish pass after all structural work is confirmed working. SEO and accessibility audits are meaningful only once the full page exists.

**Delivers:** GSAP SplitText character/line reveals on hero heading and section titles only; preloader entrance animation (< 2 seconds, `sessionStorage` skip flag); JSON-LD Person schema; keyboard navigation with `:focus-visible` rings; Lighthouse accessibility audit (WCAG AA); final Lighthouse performance audit (LCP < 2.5s mobile throttled).

**Addresses:** Animation overload guard (text reveals only on headings, under 600ms)

### Phase Ordering Rationale

- Phase 1 first because deployment config failure is invisible in dev and catastrophic post-launch
- Phase 2 before Phase 4 because TypeScript schema mismatches are cheap to fix before section components exist
- Phase 3 before Phase 4 because `prefers-reduced-motion` retrofitting is HIGH recovery cost per PITFALLS.md
- Phase 4 before Phase 5 because project cards reuse atoms and animation patterns validated in Phase 4
- Phase 6 last because polish features are additive and audits on incomplete pages are meaningless

### Research Flags

**Phases with standard, well-documented patterns (no additional research-phase needed):**
- **Phase 1:** Astro + GitHub Actions is an official workflow with complete documentation
- **Phase 2:** Content Collections + Zod schemas are official Astro docs with code examples
- **Phase 3:** GSAP + Lenis integration and Motion `useReducedMotion` are documented with examples
- **Phase 4:** Section composition follows established patterns from architecture research
- **Phase 6:** JSON-LD Person schema and WCAG AA audit are well-documented standards

**Phase that may benefit from targeted research during planning:**
- **Phase 5:** Motion `layout` prop behavior with Astro Islands has limited production examples specific to Astro — React island hydration timing (`client:load` vs `client:visible`) may affect `AnimatePresence` behavior; worth a targeted search before implementation

---

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All versions verified against npm, official docs, and changelogs. GSAP free-tier confirmed via pricing page. Tailwind v4 Vite plugin integration verified. |
| Features | HIGH (table stakes), MEDIUM (differentiators) | Core features based on established portfolio conventions. Differentiator value estimates based on practitioner sources. Anti-features are HIGH confidence. |
| Architecture | MEDIUM | Research assumed Next.js; patterns are sound but paths and API names require Astro translation (see Research Note). Build order and data-flow principles are framework-agnostic and HIGH confidence. |
| Pitfalls | HIGH | Most pitfalls confirmed across multiple authoritative sources (NNGroup, MDN, web.dev, official bug trackers). Recovery cost estimates are practitioner estimates. |

**Overall confidence:** HIGH — with the framework divergence explicitly resolved in favor of Astro 6.

### Gaps to Address

- **Motion layout animation in Astro Islands:** Verify hydration strategy (`client:load` vs `client:visible`) does not cause layout animation jitter. Address at the start of Phase 5.
- **GSAP + Lenis in Astro `<script>` blocks:** Confirm the integration pattern works cleanly with Astro's script hoisting. Quick integration test in Phase 3.
- **Actual repo name for `base` config:** Confirm the GitHub repository name matches the `base` value used in `astro.config.mjs` before first deploy. If the repo is `<username>.github.io`, `base` should be omitted entirely.

---

## Sources

### Primary (HIGH confidence)
- [Astro GitHub Releases](https://github.com/withastro/astro/releases) — v6.4.6 stable confirmed
- [Astro GitHub Pages Deploy Docs](https://docs.astro.build/en/guides/deploy/github/) — base path, workflow config
- [Astro Content Collections docs](https://docs.astro.build/en/guides/content-collections/) — Zod schema + TypeScript inference
- [Tailwind CSS v4 Blog Post](https://tailwindcss.com/blog/tailwindcss-v4) — v4.3.0 current
- [Install Tailwind CSS with Astro](https://tailwindcss.com/docs/installation/framework-guides/astro) — Vite plugin canonical approach
- [GSAP Pricing Page](https://gsap.com/pricing/) — 100% free including ScrollTrigger, SplitText confirmed
- [Motion for React Docs](https://motion.dev/docs/react) — scroll animation, layout, AnimatePresence
- [prefers-reduced-motion — web.dev](https://web.dev/articles/prefers-reduced-motion)
- [Animation and motion accessibility — web.dev](https://web.dev/learn/accessibility/motion)
- [Scroll-Triggered Text Animations Delay Users — NNGroup](https://www.nngroup.com/articles/scroll-animations/)
- [Animation performance and frame rate — MDN](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Animation_performance_and_frame_rate)
- [Joffrey Spitzer Portfolio: Minimalist Astro + GSAP Build — Codrops](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/) — production Astro + GSAP reference

### Secondary (MEDIUM confidence)
- [Astro + Tailwind v4 DEV article](https://dev.to/dipankarmaikap/how-to-use-tailwind-css-v4-in-astro-31og) — integration pattern
- [Fixing Layout Shifts Caused by Web Fonts — DebugBear](https://www.debugbear.com/blog/web-font-layout-shift)
- [GSAP vs Motion performance comparison — Motion docs](https://motion.dev/docs/gsap-vs-motion)
- [Web Fonts and CLS — Sentry](https://blog.sentry.io/web-fonts-and-the-dreaded-cumulative-layout-shift/)
- [Costly CSS Properties — DEV Community](https://dev.to/leduc1901/costly-css-properties-and-how-to-optimize-them-3bmd)

### Tertiary (LOW confidence)
- [2025 Developer Portfolio Tips — DEV Community](https://dev.to/wrypa/2025-developer-portfolio-tips-how-to-keep-yours-modern-professional-3l87) — single-author opinion, used for trend cross-reference only
- [Portfolio Case Study Length — joellipton.medium.com](https://joellipton.medium.com/youre-putting-too-much-detail-on-your-portfolio-case-studies-here-s-the-proof-572bef94a7f) — practitioner argument for 800-1500 word case study limit

---

*Research completed: 2026-06-13*
*Ready for roadmap: yes*
