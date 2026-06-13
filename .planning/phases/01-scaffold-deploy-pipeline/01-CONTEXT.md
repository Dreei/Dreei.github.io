# Phase 1: Scaffold & Deploy Pipeline - Context

**Gathered:** 2026-06-13
**Status:** Ready for planning

<domain>
## Phase Boundary

A scaffolded Astro 6 project with a GitHub Actions pipeline that deploys to a verified live GitHub Pages URL — correct asset resolution, `.nojekyll` present, and a minimal professional placeholder page live at the production URL. No design system, no data layer, no animation — those are Phases 2–3.

</domain>

<decisions>
## Implementation Decisions

### Repo & Live URL
- **D-01:** Deploy as a GitHub **user site**: repo named `Dreei.github.io` (GitHub username: `Dreei`), live at `https://dreei.github.io/`. No `base` path config needed — site serves from root. This eliminates the base-path 404 pitfall entirely.
- **D-02:** [UPDATED 2026-06-13] A GitHub scan confirmed the `Dreei.github.io` user-site slot is **empty and available** — no old portfolio repo exists on the `Dreei` account, no repo has Pages enabled, and `https://dreei.github.io/` returns 404. The original "old portfolio occupies the slot, cut over by renaming/archiving" assumption was **incorrect and is dropped**. Phase 1 simply **creates** the `Dreei.github.io` repo and pushes the skeleton — no rename, no archive, no downtime. The pipeline is still verified against the real production URL from day one.
- **D-03:** No GitHub remote exists yet — creating the repo and pushing is part of this phase's work.

### Scaffold Scope
- **D-04:** **Minimal scaffold**: Astro 6 empty template with TypeScript strict + the deploy pipeline only. Do NOT install React, Tailwind, fonts, or animation libraries — each later phase installs its own dependencies (Tailwind in Phase 2, GSAP/Lenis/Motion in Phase 3).
- **D-05:** Package manager is **npm** (`package-lock.json`; auto-detected by `withastro/action`).

### Placeholder Page
- **D-06:** Placeholder is a **single dark, centered card**: name, role line, and contact links. Hardcoded markup is fine — no design system, no data files yet (those are Phase 2 concerns).
- **D-07:** Placeholder content:
  - Name: Andrei
  - Role line: **"AI Engineer and Full Stack Developer"**
  - Links: GitHub `https://github.com/Dreei`, LinkedIn `https://www.linkedin.com/in/arvillanueva1/`, email `benzdrei.2619@gmail.com`
- **D-08:** The public contact email is `benzdrei.2619@gmail.com` — this carries forward to the Phase 4 contact section.

### Pipeline Behavior
- **D-09:** Rename the local branch from `master` to `main` (`git branch -m master main`) **before the first push**. All workflow triggers reference `main`.
- **D-10:** Deploy on **every push to `main`** plus a `workflow_dispatch` manual trigger for redeploys without a commit.
- **D-11:** CI runs **`astro check` before build** — type/diagnostic errors block the deploy. (Pays off from Phase 2 onward when typed data schemas arrive.)
- **D-12:** **Post-deploy smoke test**: after deploy, CI curls `https://dreei.github.io/` and asserts HTTP 200 + non-empty body (per research pitfall #2 recommendation).

### Claude's Discretion
- Node version pinning, Actions caching, workflow concurrency settings, exact placeholder styling (within "dark, centered, professional"), page `<title>`, directory layout of the Astro scaffold.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Stack & Versions
- `.planning/research/STACK.md` — Researched stack versions and install commands (Astro 6.4.6, npm-based scaffold)
- `CLAUDE.md` — Locked stack table, version compatibility matrix, and "What NOT to Use" list (e.g., `withastro/action` for deploy)

### Deploy Pitfalls
- `.planning/research/PITFALLS.md` — Pitfall 2 (base path breaks assets — moot for user site but explains the smoke-test requirement) and Pitfall 3 (static-host routing 404s, relevant to verifying `.nojekyll` and asset resolution)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None — greenfield repo. Only `.planning/` docs and `CLAUDE.md` exist; no source code yet.

### Established Patterns
- None yet — this phase establishes the foundational patterns (project layout, CI workflow).

### Integration Points
- Git state: local branch is currently `master` with no remote. Branch rename (D-09) and remote creation (D-03) must happen before the first deploy.
- GSD config commits planning docs (`commit_docs: true`); the deploy workflow will also build on pushes that only touch `.planning/` — acceptable for a solo repo.

</code_context>

<specifics>
## Specific Ideas

- The placeholder should not look like an abandoned project — it replaces a live (if dated) portfolio, so anyone landing mid-build gets a clean professional card with working contact links.
- Verification of this phase means the **live production URL**, not a local build: `https://dreei.github.io/` loads with all assets resolving and returns 200.

</specifics>

<deferred>
## Deferred Ideas

- Custom domain (e.g., pointing a personal domain at GitHub Pages via CNAME) — can be layered on later without rework since base stays `/`; not in v1 scope.
- LinkedIn/GitHub/email links move from hardcoded placeholder into typed data files in Phase 2 (DATA-01).

</deferred>

---

*Phase: 1-Scaffold & Deploy Pipeline*
*Context gathered: 2026-06-13*
