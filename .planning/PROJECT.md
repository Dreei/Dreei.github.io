# Revised Portfolio

## What This Is

A complete from-scratch rebuild of Andrei's personal portfolio site — a UI-heavy, visually striking personal brand hub for anyone who looks him up (recruiters, clients, peers). All content (projects, tech stack, experience, contact info) is driven from data files in the codebase, so updating the portfolio means editing data, never markup.

## Core Value

The portfolio must make people stop and stare — a striking, beautifully animated design that immediately sets Andrei apart — while staying effortless to keep current through data-file-driven content.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Striking dark-futuristic visual design — bold yet refined, strong typography, glows/gradients
- [ ] Smooth scroll-driven animations and section reveals throughout
- [ ] Projects showcase as the centerpiece — cards that expand into detail views
- [ ] Tech stack / skills section with visual presentation
- [ ] About + experience section (bio, work history / timeline)
- [ ] Contact + socials section (email, GitHub, LinkedIn)
- [ ] All section content sourced from data files — adding a project/skill/job requires only a data edit
- [ ] Hybrid structure: single-page main scroll flow, projects expandable into detail views
- [ ] Deployed to GitHub Pages with a working build pipeline

### Out of Scope

- 3D / WebGL scenes (Three.js, shaders) — user explicitly chose animation + visuals over 3D; adds weight and complexity without serving the core value
- Heavy micro-interaction layer (cursor effects, magnetic buttons) — not selected as a wow-factor priority; subtle hover polish is fine, a dedicated interaction system is not
- CMS or admin UI for content — data files in code are the chosen editing model; a CMS contradicts the simplicity goal
- Blog — not selected as a section; can be a future milestone if desired
- Server-side runtime features (API routes, SSR-at-request-time, contact form backend) — GitHub Pages is static-only

## Context

- Replaces an existing portfolio that failed on every front: looked dated/generic, was painful to update (markup edits everywhere), presented projects weakly, and carried tech debt the user doesn't want to maintain. The rebuild directly answers each failure: striking design, data-driven content, projects as the centerpiece, and a clean modern stack.
- The user deliberately left stack choice to research — recommend the best 2025 stack for an animated, fully static, data-driven portfolio.
- Aesthetic direction combines three selected moods: minimal & refined (whitespace, sharp typography), dark & futuristic (dark theme, glows, gradients), bold & expressive (big type, strong color moments). The synthesis: a dark, confident, editorial design with restrained but high-impact motion.
- Wow factor comes from smooth animations (scroll-driven reveals, transitions) and striking visuals (layout, typography, imagery) — not 3D or gimmicks.

## Constraints

- **Hosting**: GitHub Pages — site must build to fully static assets; no server runtime. Routing for project detail views must work under static hosting (hash routing, pre-rendered routes, or client-side routing with a 404 fallback).
- **Content model**: All portfolio content lives in typed data files within the repo — components render from data, never hardcode content.
- **Performance**: Animation-heavy but must stay smooth — favor transform/opacity animations and lazy-loaded media so the striking design doesn't cost responsiveness.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Full rebuild instead of revamping old portfolio | Old site failed on design, maintainability, content, and tech debt simultaneously | — Pending |
| Data-file-driven content (no CMS) | User wants to add projects/skills by editing a data file in code; keeps stack static and simple | — Pending |
| Hybrid structure (single-page scroll + expandable project details) | Best of both: cohesive animated flow with room for deep project storytelling | — Pending |
| GitHub Pages hosting | Free, hosted straight from the repo | — Pending |
| No 3D/WebGL | Wow factor via animation and visual design instead; less weight and complexity | — Pending |
| Stack chosen by research | User open to best-fit modern stack for static, animated, data-driven sites | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-06-13 after initialization*
