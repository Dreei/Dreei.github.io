# Requirements: Revised Portfolio

**Defined:** 2026-06-13
**Core Value:** The portfolio must make people stop and stare — a striking, beautifully animated design that immediately sets Andrei apart — while staying effortless to keep current through data-file-driven content.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Foundation & Data

- [ ] **DATA-01**: All portfolio content (projects, skills, experience, contact/socials, bio) lives in typed data files with validated schemas — components never hardcode content
- [ ] **DATA-02**: Visitor sees an updated site after a content change made only by editing a data file and pushing (no markup edits)
- [ ] **FOUND-01**: Site builds to fully static assets and deploys to GitHub Pages via automated pipeline on push
- [ ] **FOUND-02**: All assets and routes resolve correctly on the GitHub Pages production URL (base path configured)

### Design System

- [ ] **DSGN-01**: Visitor experiences a cohesive dark-futuristic theme — dark palette, glow/gradient accent system (1-2 accent colors), bold display typography with refined body text
- [ ] **DSGN-02**: All text meets WCAG AA contrast (4.5:1 minimum) on the dark theme
- [ ] **DSGN-03**: Visitor on any device (320px–1280px+) sees a fully responsive layout with touch-friendly targets

### Sections

- [ ] **SECT-01**: Visitor lands on a hero with name, role statement, and animated typographic entrance
- [ ] **SECT-02**: Visitor can read an about section with bio and photo/avatar
- [ ] **SECT-03**: Visitor can scan skills as a grouped grid by category (e.g., Frontend, Backend, Tools) — no progress bars
- [ ] **SECT-04**: Visitor can browse an experience timeline (company, title, dates, highlights) revealed on scroll
- [ ] **SECT-05**: Visitor can contact via mailto link with copy-to-clipboard email button, plus GitHub and LinkedIn links
- [ ] **SECT-06**: Visitor can navigate between sections via a nav bar with scroll-spy active-section highlighting
- [ ] **SECT-07**: Sections flow together with transition dividers (gradient fades) — no "list of sections" feeling

### Projects

- [ ] **PROJ-01**: Visitor sees a curated project grid (4–8 cards) with thumbnail, title, tech tags, short description, and GitHub/live links
- [ ] **PROJ-02**: Visitor gets hover polish on project cards — subtle scale, image overlay, quick-action links
- [ ] **PROJ-03**: Visitor can open a pre-rendered detail page per project telling the story: problem → approach → results, with images, tech tags, and links
- [ ] **PROJ-04**: Project detail routes work on GitHub Pages — direct URL visits and refreshes do not 404

### Animation

- [ ] **ANIM-01**: Sections reveal with smooth scroll-driven animations (fade-up, staggered children) as the visitor scrolls
- [ ] **ANIM-02**: Visitor experiences smooth inertia scrolling (Lenis) integrated with scroll-triggered animations
- [ ] **ANIM-03**: Hero and section headings animate with text split / line-mask reveals
- [ ] **ANIM-04**: First-time visitor sees a brief preloader entrance animation (<2s), skipped on repeat visits within session
- [ ] **ANIM-05**: Visitor with `prefers-reduced-motion` enabled sees all content without motion — no invisible content, no opacity-0 traps
- [ ] **ANIM-06**: All animations run at 60fps — transform/opacity only; glows on pseudo-elements, no animated blur/box-shadow

### SEO & Meta

- [ ] **SEO-01**: Site ships title, meta description, and canonical URL in static HTML
- [ ] **SEO-02**: Shared links render a professional social preview card (Open Graph + Twitter meta with 1200×630 image) — present in static HTML, not JS-injected
- [ ] **SEO-03**: Site includes JSON-LD Person schema (name, jobTitle, sameAs links) in static HTML
- [ ] **SEO-04**: Site has favicons (32×32 + 180×180 Apple touch icon)

### Performance

- [ ] **PERF-01**: Initial load is fast — LCP under 2.5s on the production URL; hero/LCP image eager-loaded, below-fold media lazy-loaded
- [ ] **PERF-02**: Images served in modern formats (WebP/AVIF) with no layout shift from fonts or media

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Projects

- **PROJ-05**: Each project detail page gets its own Open Graph meta for per-project social sharing

### Accessibility

- **A11Y-01**: Custom visible `:focus-visible` rings in accent color and skip-to-content link for full keyboard navigation polish

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| 3D / WebGL scenes | User chose animation + visuals over 3D; ~200KB+ payload and complexity without serving core value |
| Custom cursor / cursor trails | Not selected as wow factor; intrusive on touch devices, accessibility issues |
| Particle / canvas backgrounds | Continuous GPU draw, mobile battery drain, jank risk alongside scroll animations |
| Contact form with backend | GitHub Pages is static-only; mailto + copy button covers the need without spam/infra |
| Dark/light mode toggle | Dark is the brief; a toggle doubles design surface for zero benefit to the goal |
| CMS / admin UI | Contradicts data-file-driven editing model |
| Blog / writing section | Not selected; significant content maintenance burden — possible future milestone |
| Skill progress bars / percentages | Arbitrary numbers undermine credibility with technical reviewers |
| Auto-playing video backgrounds | Heavy payload, WCAG motion/seizure risk, battery drain |
| Infinite scroll / pagination in projects | Curation is the feature — 4–8 strong projects beats volume |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| FOUND-01 | Phase 1 | Pending |
| FOUND-02 | Phase 1 | Pending |
| DATA-01 | Phase 2 | Pending |
| DATA-02 | Phase 2 | Pending |
| DSGN-01 | Phase 2 | Pending |
| DSGN-02 | Phase 2 | Pending |
| DSGN-03 | Phase 2 | Pending |
| ANIM-01 | Phase 3 | Pending |
| ANIM-02 | Phase 3 | Pending |
| ANIM-05 | Phase 3 | Pending |
| ANIM-06 | Phase 3 | Pending |
| SECT-01 | Phase 4 | Pending |
| SECT-02 | Phase 4 | Pending |
| SECT-03 | Phase 4 | Pending |
| SECT-04 | Phase 4 | Pending |
| SECT-05 | Phase 4 | Pending |
| SECT-06 | Phase 4 | Pending |
| SECT-07 | Phase 4 | Pending |
| PROJ-01 | Phase 5 | Pending |
| PROJ-02 | Phase 5 | Pending |
| PROJ-03 | Phase 5 | Pending |
| PROJ-04 | Phase 5 | Pending |
| ANIM-03 | Phase 6 | Pending |
| ANIM-04 | Phase 6 | Pending |
| SEO-01 | Phase 6 | Pending |
| SEO-02 | Phase 6 | Pending |
| SEO-03 | Phase 6 | Pending |
| SEO-04 | Phase 6 | Pending |
| PERF-01 | Phase 6 | Pending |
| PERF-02 | Phase 6 | Pending |

**Coverage:**
- v1 requirements: 30 total
- Mapped to phases: 30
- Unmapped: 0 ✓

---
*Requirements defined: 2026-06-13*
*Last updated: 2026-06-13 after roadmap creation*
