<!-- GSD:project-start source:PROJECT.md -->

## Project

**Revised Portfolio**

A complete from-scratch rebuild of Andrei's personal portfolio site — a UI-heavy, visually striking personal brand hub for anyone who looks him up (recruiters, clients, peers). All content (projects, tech stack, experience, contact info) is driven from data files in the codebase, so updating the portfolio means editing data, never markup.

**Core Value:** The portfolio must make people stop and stare — a striking, beautifully animated design that immediately sets Andrei apart — while staying effortless to keep current through data-file-driven content.

### Constraints

- **Hosting**: GitHub Pages — site must build to fully static assets; no server runtime. Routing for project detail views must work under static hosting (hash routing, pre-rendered routes, or client-side routing with a 404 fallback).
- **Content model**: All portfolio content lives in typed data files within the repo — components render from data, never hardcode content.
- **Performance**: Animation-heavy but must stay smooth — favor transform/opacity animations and lazy-loaded media so the striking design doesn't cost responsiveness.

<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->

## Technology Stack

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Astro | 6.4.6 (stable) | Site framework, build system, static output, routing | Zero JavaScript by default; Islands architecture ships React only where interaction is needed. Generates pre-rendered HTML for every route (project pages included), solving GitHub Pages routing without hacks. Official GitHub Action included. Bundles are ~12 KB vs Next.js ~247 KB for equivalent page. Content Collections with Zod are the built-in answer to typed data files — exactly the content model this project needs. |
| React | 19 (via `@astrojs/react`) | Interactive component islands — animated cards, expand/collapse detail views | Astro v6 ships with `@vitejs/plugin-react` v5 which fully supports React 19. Only use React for the interactive islands — project cards, nav state, expandable detail views. Static sections are plain `.astro` components. Keeps bundle minimal. |
| TypeScript | 5.x (bundled with Astro) | Type safety across data files, components, content schemas | First-class in Astro 6. Content Collections generate TypeScript interfaces automatically from your Zod schemas — adding a project field gets caught at build time if a data file is missing it. Non-negotiable for a data-driven content model. |
| Tailwind CSS | 4.3.0 | Utility-first styling, design tokens, responsive layout | v4 released Jan 2025, stable at 4.3.0. CSS-first config (`@theme` in CSS, no `tailwind.config.js`). Up to 5× faster builds via Lightning CSS compiler. CSS custom properties mean design tokens (colors, spacing, radii) are live in the browser and usable in animation keyframes. Vite plugin integration with Astro is now the canonical approach — `@astrojs/tailwind` is deprecated for v4. |

### Animation Stack

| Library | Version | Purpose | Rationale |
|---------|---------|---------|-----------|
| GSAP + ScrollTrigger | 3.15.0 | Scroll-driven section reveals, timeline sequences, staggered entrance animations, pinned sections | GSAP is now 100% free including all premium plugins (Webflow acquisition, April 2025). ScrollTrigger is the industry standard for scroll-driven animation — handles scrub, pin, parallax, and multi-step timelines with frame-accurate control. No peer dep on React; works in any `.astro` script block or React `useEffect`. Use for: hero entrance, section reveals, timeline animations, staggered card grids. |
| GSAP SplitText | 3.15.0 (bundled with gsap) | Character/word/line text animations | Previously Club-only, now free. Essential for the "bold type" aesthetic: letter-by-letter reveals, word-stagger entrances on headings. Pairs directly with ScrollTrigger. |
| Motion (`motion/react`) | 12.40.0 | React island animations — layout transitions, exit animations, AnimatePresence, spring physics | Formerly `framer-motion`, renamed to `motion` in 2025 (package: `motion`, import: `motion/react`). Declarative API fits React islands naturally. Use for: project card expand/collapse (layout animation), AnimatePresence on detail view enter/exit, gesture-driven hover states. GSAP handles scroll sequences; Motion handles React component state transitions. |
| Lenis | 1.3.23 | Smooth scroll inertia | Lightweight (the old `@studio-freight/lenis` — now just `lenis`). Replaces jerky native scroll with buttery eased inertia. Integrates with GSAP ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`. Essential for the refined, high-end feel. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `clsx` + `tailwind-merge` | latest | Conditional class merging | Every React component that has variant states. `clsx` for conditionals, `tailwind-merge` to resolve Tailwind class conflicts. Standard pattern — no CVA needed for this project's scale. |
| `@fontsource-variable/bricolage-grotesque` | latest | Display/heading font — variable weight | Self-hosted via Fontsource — no FOUT, no Google Fonts privacy issues, tree-shakeable. Variable font means one file covers all weights. Use for all headings, hero type, section titles. |
| `@fontsource-variable/inter` | latest | Body/UI font | Industry standard for UI legibility. Variable weight covers everything from thin labels to semi-bold UI text. Pairs with Bricolage Grotesque: expressive headings + rational body. |
| `zod` | 4.x (bundled with Astro 6) | Data file schema validation | Astro 6 upgraded to Zod 4. Define schemas in `src/content.config.ts` for projects, experience, skills. TypeScript interfaces auto-generated — adding a field to a data file gets full completion. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| Vite | Build tool (Astro bundles it) | Astro 6 uses Vite 7 internally. No separate config needed for this project — Astro wraps it. Tailwind v4 Vite plugin goes under the `vite.plugins` key in `astro.config.mjs`. |
| `@astrojs/react` | Astro React integration | Enables React islands. Install with `npx astro add react` — handles all config automatically. |
| `@tailwindcss/vite` | Tailwind v4 Vite plugin | Replaces the deprecated `@astrojs/tailwind`. Goes in `astro.config.mjs` under `vite.plugins`, not `integrations`. |
| GitHub Actions + `withastro/action` | CI/CD deploy pipeline | Official Astro GitHub Action. Handles build + deploy to `gh-pages` branch in one workflow file. Detects package manager from lockfile automatically. |

## Installation

# Scaffold Astro project (select "Empty" template, TypeScript strict)

# Add React islands support

# Tailwind CSS v4 via Vite plugin

# Animation core

# Fonts (self-hosted, variable)

# Class merging utilities

## GitHub Pages Deployment Story

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative Instead |
|-------------|-------------|----------------------------------|
| Astro 6 | Next.js 15 | App-like products with user auth, API routes, ISR, server actions. Next.js ships 247KB minimum; overkill and harder to fully static-export for this use case. |
| Astro 6 | Vite + React SPA | You want zero framework overhead and are comfortable building routing, data layer, SEO manually. No pre-rendering = worse SEO and GitHub Pages routing problems. |
| Astro 6 | Gatsby | Gatsby is effectively in maintenance mode — active community has migrated to Astro for static sites. |
| GSAP ScrollTrigger | CSS Scroll-Driven Animations (native) | Browser support is still maturing (Firefox support arrived in 2024). Fine for simple reveals; not yet reliable enough for complex pinned/scrub sequences. Use GSAP for complex, CSS SDAs for very simple transitions only. |
| GSAP ScrollTrigger | Intersection Observer + CSS transitions | Simple enter/exit only. Cannot do scrub, pin, or sequenced multi-step timelines. Fine as a fallback inside GSAP's own `once: true` mode, but not a replacement for the animation goal. |
| Motion (`motion/react`) | React Spring | Both solve spring physics + layout transitions. Motion is better documented, more actively maintained, and the rebranding to `motion` signals long-term independence from Framer's product roadmap. |
| Lenis | `locomotive-scroll` | locomotive-scroll v5 rewrote itself on top of Lenis. Use Lenis directly. |
| Tailwind CSS v4 | CSS Modules / vanilla CSS | Valid for large teams with strict encapsulation needs. For a solo portfolio with a single design system, Tailwind's utility classes + `@theme` tokens are faster and require zero class naming overhead. |
| Bricolage Grotesque | Clash Display / PP Neue Montreal | Clash Display (Fontshare, free) and PP Neue Montreal (commercial) are strong alternatives if you prefer a more geometric, structured grotesque. Bricolage Grotesque is free, variable, and has organic tension that suits the "bold but refined" aesthetic. Swap in Clash Display from Fontshare at zero cost if preferred. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| `@astrojs/tailwind` (the Astro integration) | Deprecated for Tailwind v4. It wraps v3 behavior. Installing it with v4 causes conflicting config setups. | `@tailwindcss/vite` plugin directly in `astro.config.mjs` under `vite.plugins` |
| `framer-motion` package | Renamed to `motion` in 2025 — old package still publishes but points to new one; import paths will diverge. Start with `motion` from the beginning. | `motion` + `import { motion } from 'motion/react'` |
| `@studio-freight/lenis` | Old scoped package, deprecated and unmaintained. Was renamed to `lenis`. | `lenis` (unscoped) |
| `react-router` + `HashRouter` for project routes | Hash URLs (`/#/projects/my-app`) are ugly and fragile on GitHub Pages. Not needed with Astro — pre-render each project page as `/projects/[slug].html`. | Astro file-based routing + `getStaticPaths()` |
| `next/image` or Next.js-specific optimizations | You're not using Next.js. | Astro's built-in `<Image />` from `astro:assets` — handles optimization, responsive sizes, lazy loading at build time. |
| GSAP `gsap-trial` package | Trial package (legacy artifact from the paid era, pre-April 2025). Not needed — full `gsap` is now free and includes all plugins. | `gsap` (unscoped) |
| Three.js / WebGL / R3F | Explicitly out of scope per project brief. Adds 600KB+ and requires GPU-bound architecture. | GSAP + Motion for visual impact without 3D cost |
| `styled-components` / Emotion | Runtime CSS-in-JS conflicts with Astro's static build and adds JS weight. Zero benefit over Tailwind + scoped `<style>` in `.astro` files. | Tailwind CSS v4 + Astro scoped styles |
| `react-scroll` or `react-scrollspy` | Thin wrappers over scroll events. GSAP ScrollTrigger and Lenis handle this far more powerfully and are already in the stack. | GSAP ScrollTrigger + Lenis |

## Animation Architecture Pattern

- Hero entrance timeline (text reveal, glows, background)
- Section scroll-triggered reveals (stagger, fade-up)
- SplitText character animations on headings
- Pinned sections if used
- Any animation tied to scroll position via `.scrollTrigger`
- Project card expand / collapse (layout animation via `layout` prop)
- `AnimatePresence` — project detail view enter/exit
- Hover state springs on interactive elements

## Version Compatibility

| Package | Compatible With | Notes |
|---------|----------------|-------|
| `astro@6.4.6` | `@astrojs/react@^4`, React 19, Vite 7, Zod 4 | Node 22 minimum. Zod 4 is a breaking change from Zod 3 — do not install `zod@3` manually; Astro bundles v4. |
| `tailwindcss@4.3.0` | `@tailwindcss/vite`, Vite 7, PostCSS optional | `@astrojs/tailwind` integration is incompatible with v4. Use Vite plugin only. |
| `gsap@3.15.0` | Framework-agnostic | No React peer dep. Use in `.astro` `<script>` blocks for page-level scroll sequences; use in React `useGSAP()` hook (from `@gsap/react`) for island-scoped animations. |
| `@gsap/react` | `react@19`, `gsap@3.15.0` | Optional but recommended for React islands — provides `useGSAP` hook that registers/cleans up timelines correctly. |
| `motion@12.40.0` | React 18+, React 19 confirmed | Import from `motion/react`. `framer-motion` package still resolves but start fresh with `motion`. |
| `lenis@1.3.23` | Framework-agnostic | Initialize in an Astro layout `<script>` block. Expose via `window.lenis` or a module for GSAP integration. |

## Sources

- [Astro GitHub Releases](https://github.com/withastro/astro/releases) — v6.4.6 confirmed stable (June 10, 2026)
- [Astro GitHub Pages Deploy Docs](https://docs.astro.build/en/guides/deploy/github/) — base path, workflow config verified
- [Tailwind CSS v4 Blog Post](https://tailwindcss.com/blog/tailwindcss-v4) — v4.0 Jan 2025, v4.3.0 current on npm (HIGH confidence)
- [Install Tailwind CSS with Astro](https://tailwindcss.com/docs/installation/framework-guides/astro) — Vite plugin canonical approach verified
- [GSAP Pricing Page](https://gsap.com/pricing/) — 100% free confirmed including ScrollTrigger, SplitText (HIGH confidence)
- [GSAP npm](https://www.npmjs.com/package/gsap) — v3.15.0 latest stable
- [Motion npm](https://www.npmjs.com/package/motion) — v12.40.0 latest; `motion/react` import path
- [Motion for React Docs](https://motion.dev/docs/react) — scroll animation capabilities verified
- [Lenis npm](https://www.npmjs.com/package/lenis) — v1.3.23, unscoped `lenis` package (not `@studio-freight/lenis`)
- [Astro + Tailwind v4 DEV article](https://dev.to/dipankarmaikap/how-to-use-tailwind-css-v4-in-astro-31og) — integration pattern verified (MEDIUM confidence)
- [React 19 + Astro 6 compatibility](https://docs.astro.build/en/guides/integrations-guide/react/) — confirmed via `@vitejs/plugin-react` v5
- [GSAP vs Motion comparison](https://motion.dev/docs/gsap-vs-motion) — informed the two-library split rationale
- [Astro Content Collections docs](https://docs.astro.build/en/guides/content-collections/) — Zod schema + TypeScript inference pattern
- [Bricolage Grotesque Google Fonts](https://fonts.google.com/specimen/Bricolage+Grotesque) — free, variable, confirmed active
- Fontsource (`@fontsource-variable/*`) — self-hosted font delivery, verified package naming pattern

<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->

## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->

## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->

## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->

## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:

- `/gsd:quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd:debug` for investigation and bug fixing
- `/gsd:execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->

## Developer Profile

> Profile not yet configured. Run `/gsd:profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
