# Walking Skeleton — Revised Portfolio

**Phase:** 1
**Generated:** 2026-06-13

## Capability Proven End-to-End

A visitor can hit the live GitHub Pages URL (https://dreei.github.io/) and load a working, professionally styled placeholder page with all assets resolving correctly — proving the full scaffold → build → CI → deploy → live-URL stack works before any feature code is written.

> Note: this project has no database. The standard "real read + real write" skeleton item is N/A. The end-to-end proof is substituted with **a real automated deploy to the production GitHub Pages URL, verified by a post-deploy HTTP-200 smoke test and a human browser check** (the highest-leverage risk for a static GitHub Pages site).

## Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Astro 6.4.6 (static output) | Zero-JS-by-default, pre-renders every route as static HTML — solves GitHub Pages routing and SEO without hacks. Content Collections + Zod are the built-in answer to the data-file content model (used from Phase 2). Locked in CLAUDE.md. |
| Rendering | `output: 'static'` (SSG) | GitHub Pages is static-only; SSG gives crawlable HTML and clean URLs for future `/projects/[slug]` routes (Phase 5). |
| Hosting / deploy target | GitHub Pages **user site** — repo `Dreei.github.io`, live at `https://dreei.github.io/` | User-site at root means NO `base` path config (D-01), eliminating the base-path 404 pitfall entirely. Deploy via official `withastro/action` + `actions/deploy-pages`. |
| Base path | None (root `/`) | User site serves from root; `base` is deliberately omitted in `astro.config.mjs` (D-01). Custom domain deferred (still maps to `/`, no rework). |
| Package manager | npm (`package-lock.json` committed) | Auto-detected by `withastro/action` (D-05). |
| CI/CD | GitHub Actions: `astro check` gate → build → deploy → smoke test | `astro check` blocks deploy on type errors (D-11); post-deploy curl asserts HTTP 200 + non-empty body (D-12); triggers on push to `main` + `workflow_dispatch` (D-10). Least-privilege `permissions` (`pages: write`, `id-token: write`). |
| Default branch | `main` (renamed from `master` before first push, D-09) | Workflow triggers reference `main`. |
| TypeScript | strict (`astro/tsconfigs/strict`) | Non-negotiable for the typed data-file content model arriving in Phase 2. |
| Directory layout | Astro default: `src/pages/` (file-based routing), `public/` (static passthrough incl. `.nojekyll`), `astro.config.mjs` at root | Conventional Astro structure; `getStaticPaths()` under `src/pages/projects/` will host pre-rendered detail routes in Phase 5. |
| Styling (this phase only) | Scoped inline `<style>` in the placeholder `.astro` | D-04/D-06 — no design system yet. Tailwind v4 (via `@tailwindcss/vite`, NOT `@astrojs/tailwind`) arrives in Phase 2. |

## Stack Touched in Phase 1

- [x] Project scaffold (Astro 6, npm, TypeScript strict, build via `npm run build`)
- [x] Routing — one real route (`/` via `src/pages/index.astro`, file-based routing)
- [ ] Database — N/A (no database in this project; substituted with real production deploy)
- [x] UI — one real rendered page (dark placeholder card with working contact links)
- [x] Deployment — real automated deploy to GitHub Pages, verified live at https://dreei.github.io/ (smoke test + human check)

## Out of Scope (Deferred to Later Slices)

Explicitly NOT in the skeleton — this list prevents later phases from re-litigating Phase 1's minimalism:

- React islands / `@astrojs/react` (Phase 2+, only where interaction is needed)
- Tailwind CSS v4, `@theme` design tokens (Phase 2 — via `@tailwindcss/vite`)
- Fonts (`@fontsource-variable/*`), typography system (Phase 2)
- Zod Content Collections / typed data files (Phase 2 — DATA-01/02)
- Animation stack: GSAP, Motion, Lenis, `prefers-reduced-motion` wrappers (Phase 3)
- All real sections: hero, about, skills, experience, contact, nav (Phase 4)
- Projects grid + pre-rendered `/projects/[slug]` detail routes (Phase 5)
- SEO meta, Open Graph, JSON-LD, favicons, preloader, Lighthouse hardening (Phase 6)
- Custom domain / CNAME (deferred; base stays `/`, no rework — per CONTEXT deferred items)

## Subsequent Slice Plan

Each later phase adds one vertical slice on top of this skeleton without altering its architectural decisions (framework, static output, user-site root, npm, Actions deploy):

- **Phase 2:** Data Layer & Design System — Zod Content Collections schemas, Tailwind v4 `@theme` tokens, fonts, UI atoms.
- **Phase 3:** Animation System — Lenis + GSAP + Motion wired up with `prefers-reduced-motion` built in from the start.
- **Phase 4:** Core Sections — hero, about, skills, experience, contact, nav — data-driven, animated, responsive.
- **Phase 5:** Projects Showcase — card grid + pre-rendered `/projects/[slug]` detail routes (GitHub Pages routing verified, no 404s).
- **Phase 6:** Polish, SEO & Performance — text reveals, preloader, SEO/OG/JSON-LD meta, favicons, Lighthouse targets.
