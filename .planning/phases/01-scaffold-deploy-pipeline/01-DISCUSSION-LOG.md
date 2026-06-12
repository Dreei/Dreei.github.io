# Phase 1: Scaffold & Deploy Pipeline - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-06-13
**Phase:** 1-Scaffold & Deploy Pipeline
**Areas discussed:** Repo & live URL, Scaffold scope, Placeholder page, Pipeline behavior

---

## Repo & Live URL

| Option | Description | Selected |
|--------|-------------|----------|
| User site | Repo `<username>.github.io` → clean root URL, no base path needed | ✓ |
| Project repo | Site at `/repo-name/`, requires `base` config and asset-path care | |
| Custom domain | CNAME + DNS setup; can be added later on top of either | |

**User's choice:** User site

| Option | Description | Selected |
|--------|-------------|----------|
| Old portfolio is there | Old site occupies the slot; this repo takes it over | ✓ |
| Slot is free | Nothing deployed there yet | |
| Something else is there | A site to keep — reconsider project-repo option | |

**User's choice:** Old portfolio is there

| Option | Description | Selected |
|--------|-------------|----------|
| Phase 1 cutover | Replace old site now; verify pipeline at real URL from day one | ✓ |
| Keep old site until done | Build in temp repo, rename at end; final config only verified at cutover | |
| Phase 1, but presentable | Cut over now with a polished placeholder card | |

**User's choice:** Phase 1 (immediate cutover)
**Notes:** Polished placeholder ended up chosen anyway in the Placeholder area.

| Option | Description | Selected |
|--------|-------------|----------|
| benzdrei | Guessed from git email | |
| benzdrei2619 | Guessed from git email | |
| Other: Dreei | User-provided GitHub username | ✓ |

**User's choice:** GitHub username is `Dreei` → repo `Dreei.github.io`, live at `https://dreei.github.io/`

---

## Scaffold Scope

| Option | Description | Selected |
|--------|-------------|----------|
| Minimal | Astro 6 empty template (TS strict) + deploy pipeline only | ✓ |
| Full stack now | Install React/Tailwind/fonts/animation libs up front | |
| Minimal + Tailwind | Also wire Tailwind so build config never changes again | |

**User's choice:** Minimal

| Option | Description | Selected |
|--------|-------------|----------|
| npm | Zero setup, auto-detected by withastro/action | ✓ |
| pnpm | Faster/stricter, needs setup step | |
| bun | Fastest, newer CI territory | |

**User's choice:** npm

---

## Placeholder Page

| Option | Description | Selected |
|--------|-------------|----------|
| Name + links card | Dark centered card: name, role, GitHub/LinkedIn/email | ✓ |
| Name only | Just the name on dark background | |
| Bare "it works" page | Astro empty template default | |

**User's choice:** Name + links card

| Option | Description | Selected |
|--------|-------------|----------|
| benzdrei.2619@gmail.com | Git email as public contact | ✓ |
| Skip email on placeholder | Defer email decision to Phase 4 | |

**User's choice:** benzdrei.2619@gmail.com

| Option | Description | Selected |
|--------|-------------|----------|
| Software Developer | Safe, broad | |
| Full-Stack Developer | Signals breadth | |
| Frontend Developer | Matches visual emphasis | |
| Other: AI Engineer and Full Stack Developer | User-provided | ✓ |

**User's choice:** "AI Engineer and Full Stack Developer"

| Option | Description | Selected |
|--------|-------------|----------|
| Skip LinkedIn for now | Add in Phase 4 | |
| Other: URL provided | https://www.linkedin.com/in/arvillanueva1/ | ✓ |

**User's choice:** LinkedIn URL provided

---

## Pipeline Behavior

| Option | Description | Selected |
|--------|-------------|----------|
| Rename to main | `git branch -m master main` before first push | ✓ |
| Keep master | Trigger workflow on master instead | |

**User's choice:** Rename to main

| Option | Description | Selected |
|--------|-------------|----------|
| Every push + manual | Push to main deploys; workflow_dispatch for re-runs | ✓ |
| Every push only | No manual re-run button | |
| Manual approval gate | Friction contradicts effortless-update goal | |

**User's choice:** Every push + manual

| Option | Description | Selected |
|--------|-------------|----------|
| astro check + build | Type errors block deploy | ✓ |
| Build only | Compile success is the only gate | |

**User's choice:** astro check + build

| Option | Description | Selected |
|--------|-------------|----------|
| Post-deploy smoke test | curl live URL, assert 200 + non-empty body | ✓ |
| Manual check only | One-time manual verification | |

**User's choice:** Post-deploy smoke test

---

## Claude's Discretion

- Node version pinning, Actions caching, workflow concurrency settings
- Exact placeholder styling (within "dark, centered, professional") and page title
- Directory layout of the Astro scaffold

## Deferred Ideas

- Custom domain via CNAME — can layer on later without rework (base stays `/`)
- Placeholder contact links migrate into typed data files in Phase 2 (DATA-01)
