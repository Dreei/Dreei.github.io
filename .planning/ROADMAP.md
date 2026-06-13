# Roadmap: Revised Portfolio

## Overview

Six phases, each delivering an end-to-end vertical slice of the portfolio. The order is dictated by a strict dependency chain: the deploy pipeline is verified on a live URL in Phase 1 (highest-leverage risk mitigation), data schemas and design tokens are established in Phase 2 before any section component can use them, the animation system with `prefers-reduced-motion` built in arrives in Phase 3 before any animated section is built, core sections are fully assembled and responsive in Phase 4, the centerpiece projects feature with detail routing lands in Phase 5, and Phase 6 delivers polish, SEO, and performance hardening on the complete site.

## Phases

**Phase Numbering:**

- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Scaffold & Deploy Pipeline** - Working Astro 6 project deployed to GitHub Pages with verified live URL
- [ ] **Phase 2: Data Layer & Design System** - Content Collections schemas, design tokens, UI atoms, and typography in place
- [ ] **Phase 3: Animation System** - Lenis + GSAP + Motion wired up with prefers-reduced-motion built in from the start
- [ ] **Phase 4: Core Sections** - Hero, About, Skills, Experience, Contact, and Navigation fully built and animated
- [ ] **Phase 5: Projects Showcase** - Project grid, card polish, pre-rendered detail routes, and GitHub Pages routing verified
- [ ] **Phase 6: Polish, SEO & Performance** - Text reveals, preloader, SEO meta, favicons, and Lighthouse targets met

## Phase Details

### Phase 1: Scaffold & Deploy Pipeline

**Goal**: A visitor can hit the live GitHub Pages URL and load a working (though empty) Astro site with all assets resolving correctly
**Mode:** mvp
**Depends on**: Nothing (first phase)
**Requirements**: FOUND-01, FOUND-02
**Success Criteria** (what must be TRUE):

  1. Running `npm run build` produces a fully static dist directory with no errors
  2. A push to the main branch triggers the GitHub Actions workflow and deploys to GitHub Pages automatically
  3. The live GitHub Pages URL loads without 404s — HTML, CSS, JS, and any static assets all resolve with the correct base path
  4. `.nojekyll` is present so GitHub Pages does not strip underscore-prefixed Astro output directories

**Plans**: 2 plans
Plans:
**Wave 1**

- [ ] 01-01-PLAN.md — Scaffold minimal Astro 6 project, build the dark placeholder page, author the deploy workflow (local-buildable)

**Wave 2** *(blocked on Wave 1 completion)*

- [ ] 01-02-PLAN.md — Cut over user-site repo, rename branch to main, push, and verify the live https://dreei.github.io/ deploy

### Phase 2: Data Layer & Design System

**Goal**: Every piece of portfolio content has a typed schema, every visual decision lives in a design token, and UI atoms are ready for section assembly
**Mode:** mvp
**Depends on**: Phase 1
**Requirements**: DATA-01, DATA-02, DSGN-01, DSGN-02, DSGN-03
**Success Criteria** (what must be TRUE):

  1. Adding a new project requires only editing a data file — no markup changes — and the change appears on the built site
  2. All colors, typography scales, spacing, and motion durations are defined in a single `@theme` block; changing a token updates every component that uses it
  3. Visitor on any screen from 320px to 1280px+ sees a correctly laid-out page with no overflow or broken UI atoms
  4. All text on the dark theme meets WCAG AA contrast (4.5:1 minimum) — verifiable with a contrast checker against the token values
  5. Fonts load without causing cumulative layout shift — hero heading area does not reflow after initial paint

**Plans**: TBD
**UI hint**: yes

### Phase 3: Animation System

**Goal**: Scroll-driven animations and smooth inertia scrolling work end-to-end, and all motion is automatically suppressed for visitors who prefer reduced motion
**Mode:** mvp
**Depends on**: Phase 2
**Requirements**: ANIM-01, ANIM-02, ANIM-05, ANIM-06
**Success Criteria** (what must be TRUE):

  1. Scrolling the page produces smooth inertia scrolling (Lenis) with no scroll jank visible at 60fps
  2. An element wrapped in the `FadeInWhenVisible` animation wrapper fades and rises into view when scrolled to
  3. A visitor with `prefers-reduced-motion: reduce` enabled sees all content immediately in its final visible state — no invisible elements, no opacity-0 traps
  4. All scroll animations use only `transform` and `opacity` — verified by checking that no `box-shadow`, `blur`, or layout properties are animated

**Plans**: TBD

### Phase 4: Core Sections

**Goal**: A visitor can scroll the complete single-page portfolio — hero, about, skills, experience, and contact — with all content driven from data files and all sections animated and mobile-responsive
**Mode:** mvp
**Depends on**: Phase 3
**Requirements**: SECT-01, SECT-02, SECT-03, SECT-04, SECT-05, SECT-06, SECT-07
**Success Criteria** (what must be TRUE):

  1. Visitor lands on a hero section showing Andrei's name and role statement with an animated typographic entrance
  2. Visitor can read the about section (bio and photo/avatar) and scan the skills grid grouped by category
  3. Visitor can scroll through the experience timeline and see each entry revealed on scroll
  4. Visitor can contact Andrei via a mailto link, copy-to-clipboard email button, GitHub link, and LinkedIn link
  5. Visitor sees the active section highlighted in the nav bar as they scroll, and clicking a nav item scrolls to that section
  6. Sections flow together through gradient transition dividers — the page reads as one continuous experience, not a list of discrete blocks

**Plans**: TBD
**UI hint**: yes

### Phase 5: Projects Showcase

**Goal**: The projects section is the centerpiece — visitor can browse a curated card grid and open any project's full detail page directly by URL on GitHub Pages without a 404
**Mode:** mvp
**Depends on**: Phase 4
**Requirements**: PROJ-01, PROJ-02, PROJ-03, PROJ-04
**Success Criteria** (what must be TRUE):

  1. Visitor sees a grid of 4–8 project cards, each showing a thumbnail, title, tech tags, short description, and GitHub/live links
  2. Hovering a project card shows a subtle scale, image overlay, and quick-action links without layout shift
  3. Visitor can navigate to `/projects/[slug]` for any project and read the full story (problem, approach, results) with images, tech tags, and links
  4. Directly visiting or refreshing a project detail URL on the GitHub Pages production domain does not return a 404

**Plans**: TBD
**UI hint**: yes

### Phase 6: Polish, SEO & Performance

**Goal**: The complete portfolio has text reveal animations on headings, a brief preloader on first visit, all SEO meta in static HTML, and passes Lighthouse performance targets on the live URL
**Mode:** mvp
**Depends on**: Phase 5
**Requirements**: ANIM-03, ANIM-04, SEO-01, SEO-02, SEO-03, SEO-04, PERF-01, PERF-02
**Success Criteria** (what must be TRUE):

  1. Hero heading and section titles animate with a line-mask / text-split character reveal on page load and scroll (GSAP SplitText)
  2. First-time visitor in a new browser session sees a brief entrance preloader (under 2 seconds); the preloader is skipped on subsequent visits within the same session
  3. Pasting the site URL into a social media composer renders a professional preview card with title, description, and a 1200×630 image — no JavaScript execution required
  4. The `<head>` of the static HTML includes a JSON-LD Person schema block with name, jobTitle, and sameAs links
  5. Browser tab and bookmarks display the correct favicon (32×32) and Apple touch icon (180×180)
  6. Lighthouse on the production URL (mobile, throttled) reports LCP under 2.5s; images are WebP/AVIF with no layout shift from fonts or media

**Plans**: TBD

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 6

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Scaffold & Deploy Pipeline | 0/2 | Not started | - |
| 2. Data Layer & Design System | 0/TBD | Not started | - |
| 3. Animation System | 0/TBD | Not started | - |
| 4. Core Sections | 0/TBD | Not started | - |
| 5. Projects Showcase | 0/TBD | Not started | - |
| 6. Polish, SEO & Performance | 0/TBD | Not started | - |
