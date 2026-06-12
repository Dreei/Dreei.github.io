# Pitfalls Research

**Domain:** Animation-heavy personal portfolio site (dark-futuristic, data-driven, GitHub Pages)
**Researched:** 2026-06-13
**Confidence:** HIGH (most pitfalls confirmed across multiple authoritative sources)

---

## Critical Pitfalls

### Pitfall 1: Animating Every Section Until the Page Feels Broken

**What goes wrong:**
Every heading fades in from the left, every paragraph slides from the right, every image scales up, background elements parallax independently. The page becomes a slot machine — visitors wait for element after element to settle before they can read anything. NNGroup research found scroll-triggered text animations actively delay users from consuming content, increasing bounce rates. One real-world case saw a 40% bounce rate increase after launch and contact form conversions cut in half.

**Why it happens:**
Each animation is added in isolation and looks good in isolation. The developer never scrolls the finished page as a visitor would, start to finish, at a normal pace. The cumulative effect only becomes visible after it's already everywhere.

**How to avoid:**
Establish an animation budget during design phase: maximum 2–3 animated elements visible at once, only one element per viewport scroll unit. Reserve scroll-driven reveals for section entrances, not every child element. Use stagger only on grid/list items, not freeform prose. Test by scrolling the full page in one continuous motion before shipping.

**Warning signs:**
- More than 3 `useEffect` or `motion.div` wrappers in a single section component
- Scroll velocity feels "sticky" or "laggy" in Chrome DevTools performance recording
- Someone watching you demo the page says "oh wait, let me let it load" when it's already loaded

**Phase to address:** Design/foundation phase — establish the animation system and budget before building any sections

---

### Pitfall 2: GitHub Pages Base Path Breaks All Assets and Routes

**What goes wrong:**
The site deploys to `https://username.github.io/repo-name/` but Vite's `base` is left at `/`. All JS, CSS, and image assets 404 because the browser looks for them at `/assets/...` instead of `/repo-name/assets/...`. The page loads blank. Alternatively, the developer sets a custom domain immediately and the base path mismatch silently disappears — until they push a second site and discover the config was always wrong.

**Why it happens:**
Local dev always runs at `/`, so the problem is invisible in development. The Vite docs document this clearly but it's a config file detail that's easy to skip when following tutorial-style setup guides.

**How to avoid:**
Set `base: '/repo-name/'` in `vite.config.ts` from day one if deploying to a project page (`username.github.io/repo-name`). If using a custom domain, set `base: '/'`. Use `import.meta.env.BASE_URL` for any manually constructed paths. Add a smoke-test step to the CI workflow: after deploy, `curl` the deployed URL and assert HTTP 200 plus a non-empty body.

**Warning signs:**
- First production deploy shows a blank white page
- Browser DevTools Network tab shows 404s for `.js` and `.css` files with paths missing the repo prefix
- `vite.config.ts` has no `base` key set and the repo is not an organization/user root page

**Phase to address:** Deployment setup phase — configure and verify before writing any content

---

### Pitfall 3: SPA Client-Side Routing Produces 404 on Direct URLs and Refresh

**What goes wrong:**
The project detail expand-views use React Router with `BrowserRouter`. Every direct link to `/projects/my-app` or browser refresh returns GitHub Pages' generic 404 because GitHub Pages serves static files and has no knowledge of client routes.

**Why it happens:**
Routing works perfectly in local dev (Vite dev server handles all paths). The problem only surfaces on the deployed static host, so it often gets discovered after the site is already announced.

**How to avoid:**
For a portfolio with hybrid structure (single-page scroll + expanded detail views), the most robust static-hosting solution is hash routing (`HashRouter` / `createHashRouter`) — URLs become `/#/projects/my-app`, which GitHub Pages never intercepts. Alternatively, use Vite's `vite-plugin-spa-fallback` (copies `index.html` to `404.html`) for clean URLs, but verify it doesn't break SEO crawlability. Decide the routing strategy during the project setup phase, not after content is built.

**Warning signs:**
- `BrowserRouter` in use without a corresponding `404.html` fallback in the repo root
- Clicking a project card works, but pasting that URL into a new tab yields GitHub's 404 page
- No routing strategy discussion in the project setup checklist

**Phase to address:** Project setup / routing architecture phase — must be decided before any navigation is wired up

---

### Pitfall 4: Animation Library Bundle Inflates LCP Past Acceptable Threshold

**What goes wrong:**
Adding Framer Motion (Motion) adds ~32 KB gzipped to the initial bundle. If the hero section also loads a custom display font (typically 40–80 KB), the total JS + font payload for first render is heavy enough to push LCP past 2.5 seconds on a mid-range mobile device, which is Google's "poor" threshold. The animation library is shipped even to users who scroll past the fold immediately.

**Why it happens:**
Animation libraries are added as a full import at the top of `App.tsx` or a shared component, so every byte ships on initial load even though most animated components are below the fold.

**How to avoid:**
Code-split animated sections with `React.lazy` + `Suspense`. Import only needed Motion components (`import { motion } from 'motion/react'` rather than the full package). Use CSS transitions for simple hover/reveal effects instead of a JS library — only reach for Motion for complex sequences (stagger, layout animations, AnimatePresence exit). Measure LCP with Lighthouse on a throttled mobile profile after first integration.

**Warning signs:**
- `import { motion, AnimatePresence, ... }` at the top of `App.tsx` or a shared layout component
- Lighthouse mobile LCP above 2.5 seconds after adding the animation library
- Bundle analyzer shows animation library in the main chunk alongside the hero section

**Phase to address:** Foundation phase when animation system is established; re-verify after each major section is added

---

### Pitfall 5: Web Fonts Cause CLS (Cumulative Layout Shift) on Load

**What goes wrong:**
The dark-futuristic design relies on a bold display typeface for large headings. On load, the browser renders the heading with a system fallback font at a different weight/width, then swaps to the custom font when it loads. The layout shifts visibly: heading height changes, content below jumps. Google's Core Web Vitals penalizes CLS scores above 0.1.

**Why it happens:**
`font-display: swap` is the default recommendation but causes exactly this shift. Developers add the font, it looks correct after load, and the shift is only visible on a throttled connection or a fresh cache.

**How to avoid:**
Use `font-display: optional` for display headings (commits to the fastest available font within 100 ms, no mid-session swap) or pair `font-display: swap` with a size-adjusted fallback using `@font-face size-adjust` to match fallback metrics to the custom font. Preload the WOFF2 file for the single weight used above-the-fold. Use only one display weight for headings (extra-bold/black) and one body weight — every additional font file is another potential shift. Self-host fonts rather than loading from Google Fonts CDN to control cache behavior.

**Warning signs:**
- Lighthouse flags CLS > 0.1
- Network tab shows fonts loading 300–800 ms after the initial HTML
- Heading area visually "pops" or shifts when reloading with cache disabled
- Multiple font weights/styles imported but only 2–3 actually used in CSS

**Phase to address:** Typography/design system setup phase — font loading strategy must be in place before any typography is finalized

---

### Pitfall 6: CSS Glow and Blur Effects Trigger Expensive Repaints

**What goes wrong:**
The dark-futuristic aesthetic uses `box-shadow` glow effects on cards and `backdrop-filter: blur()` on overlays. When these are animated (hover states, scroll-triggered entrances) or applied to large elements, the browser re-calculates the blur kernel on every frame. On mid-range laptops and phones, this causes visible frame drops (sub-30 FPS). Firefox historically has much worse `filter` and `backdrop-filter` performance than Chrome.

**Why it happens:**
The effects look stunning at 60 FPS on a developer's M-series MacBook. The performance profile only degrades on Intel integrated graphics or older mobile GPUs. The browser cannot promote blurred elements to their own compositor layer efficiently.

**How to avoid:**
Render static glows on `::before`/`::after` pseudo-elements and animate their `opacity` only — the compositor handles opacity changes without triggering repaint. Avoid animating `box-shadow` directly; if a shadow must change on hover, use CSS custom properties to interpolate or use `filter: drop-shadow()` on a GPU layer. Limit `backdrop-filter: blur()` to a single overlay element, not repeated cards. Test animations on Chrome DevTools with CPU throttling set to 6x before shipping.

**Warning signs:**
- Chrome DevTools Performance panel shows "Paint" entries on every animation frame
- Cards or sections with `backdrop-filter` cause visible lag when scrolling
- The site feels smooth on a MacBook Pro but jittery on a mid-2019 Windows laptop

**Phase to address:** Visual design implementation phase — establish glow/blur patterns as compositor-safe from the start

---

### Pitfall 7: Missing `prefers-reduced-motion` Support

**What goes wrong:**
A significant percentage of users (especially those with vestibular disorders, epilepsy, or motion sensitivity) have `prefers-reduced-motion: reduce` set in their OS. On an animation-heavy site, ignoring this causes everything from discomfort to seizure risk. WCAG 2.2 SC 2.3.3 (AAA) explicitly requires a mechanism to disable non-essential motion. Beyond accessibility compliance, this is a genuine user welfare issue.

**Why it happens:**
Developers add `prefers-reduced-motion` as an afterthought or last-minute polish item. By then, animations are spread across dozens of components and adding the media query becomes tedious.

**How to avoid:**
Build reduced-motion support into the animation system at the foundation phase, not retrofitted later. In CSS: wrap all non-essential `@keyframes` and `transition` blocks in `@media (prefers-reduced-motion: no-preference)`. In Motion/Framer: use the `useReducedMotion()` hook at the animation system level and pass it down, or configure it globally. The rule: elements should be in their final visible state immediately when `prefers-reduced-motion: reduce` is active — content must not be hidden, pending animation.

**Warning signs:**
- No `prefers-reduced-motion` media query anywhere in the codebase after animation work begins
- Elements that start `opacity: 0` and animate to `opacity: 1` — with reduced motion, they'd be invisible
- Animation utility functions have no `reducedMotion` parameter or branch

**Phase to address:** Foundation / animation system phase — non-negotiable, must be wired in before any animation is shipped

---

### Pitfall 8: Content Staleness — Site Ships Once, Never Updated

**What goes wrong:**
The portfolio ships looking great, gets shared, then sits frozen for 12–24 months while skills, projects, and job history accumulate outside it. Recruiters land on a portfolio describing a developer who appears to have stopped working in 2024. The data-file content model was supposed to make updates easy, but the friction of "open repo, edit file, commit, push" proves just high enough to defer indefinitely.

**Why it happens:**
The developer is a developer, not a content writer. Updates feel like work rather than maintenance. No reminders, no routine, no habit established during the build phase.

**How to avoid:**
Design the data files to be maximally low-friction: flat JSON or TypeScript objects, not nested config with obscure keys. Document the exact edit required to add a new project in the repo README — a 3-line diff example. Establish a personal rule during build: after each shipped project, before sharing the project link, open the portfolio data file and add it. Make the content model so obvious that future-you can do it in under 5 minutes.

**Warning signs:**
- Data file schema requires editing more than 5 fields to add a new project
- The most recent project in the portfolio was added during the initial build
- No note in the data file or README saying "to add a project, edit here"

**Phase to address:** Data modeling phase — schema design should optimize for update friction, not just render flexibility

---

### Pitfall 9: SEO Invisibility on a Pure Client-Side Rendered Site

**What goes wrong:**
A Vite + React SPA renders an empty `<div id="root">` in the initial HTML. Googlebot crawls the page, receives no content, and either defers indexing (often weeks) or indexes an empty page. The portfolio cannot be found by name search. For GitHub Pages static hosting, the correct approach is static pre-rendering (SSG), not client-side-only rendering.

**Why it happens:**
Modern React tooling defaults to CSR. The developer assumes "static site = good SEO" but the term "static" refers to hosting model, not rendering strategy. A statically hosted CSR app is still invisible to crawlers without JavaScript rendering.

**How to avoid:**
Use a framework that pre-renders HTML at build time: Next.js (static export), Astro, or Vite + vite-plugin-ssg. Every page — including expanded project detail views — must have pre-rendered HTML with title, meta description, and Open Graph tags populated from data files. At minimum, the main scroll page needs a proper `<title>` with name + role and a `<meta name="description">`.

**Warning signs:**
- `view-source:` on the deployed URL shows `<div id="root"></div>` with no visible content
- Google Search Console shows "Discovered — currently not indexed" or "Crawled — currently not indexed" for main pages
- No `<meta name="description">` in the HTML source of the deployed page

**Phase to address:** Framework/stack selection phase — SSG strategy must be chosen before writing any components

---

### Pitfall 10: Responsive Breakage of Complex Animated Layouts

**What goes wrong:**
The desktop layout uses a sophisticated CSS Grid arrangement with overlapping sections, large typographic moments, and elements positioned relative to viewport. On mobile, none of this collapses gracefully: text overflows, grid areas collapse unexpectedly, scroll-triggered animations fire at wrong offsets, and Safari on iOS has `position: sticky` and Flexbox gap bugs that produce invisible content. The result looks amateurish on the device most recruiters use to quickly skim a portfolio.

**Why it happens:**
The design is built and tested on desktop. Mobile is treated as an afterthought — media queries added at the end to "fix" rather than built in mobile-first. Animated elements with calculated pixel offsets break on different viewport sizes.

**How to avoid:**
Build mobile-first — design the single-column mobile layout first, then layer up to desktop. Use viewport-relative units (`svh`, `vw`, `clamp()`) rather than fixed pixel values for typographic scale and spacing. Test on a real iOS device (not just Chrome DevTools responsive mode) — Safari is the source of most unexpected layout bugs. Avoid animating `height`, `width`, or `margin` — only `transform` and `opacity`. For scroll-triggered offsets, use percentage-based `rootMargin` in IntersectionObserver rather than pixel values.

**Warning signs:**
- Media queries only appear at the bottom of CSS files as "fix" blocks
- Horizontal scroll appears on mobile viewport
- Safari on iPhone shows invisible sections or broken layouts that look correct in Chrome DevTools mobile simulation

**Phase to address:** Every section build phase — mobile must be verified per section, not once at the end

---

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Inline `style` for animation values | Fast to prototype | Hard to override with `prefers-reduced-motion`; CSS variables can't reach inline styles | Never — use CSS custom properties or Motion's variants |
| `!important` to force animation overrides | Unsticks a blocked animation quickly | Makes `prefers-reduced-motion` overrides impossible without `!important` escalation | Never |
| Hardcoding content in JSX instead of data files | Faster for one section | Violates the entire data-driven content model; creates inconsistent update friction | Never — content model is a core requirement |
| Deploying without CI pipeline | Saves setup time | Manual deploys are forgotten; broken builds ship silently | Only for first proof-of-concept deploy, never for the live URL |
| Loading all animation variants eagerly | Simpler imports | Animation library ships in the main chunk; delays LCP | Only acceptable if total gzipped JS stays under 100 KB |
| Using `filter: blur()` on animated cards | Looks great | Causes repaint loops, jank on mid-range hardware | Use only for static overlays, never animated or scroll-synced elements |

---

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| GitHub Pages + Vite | Leaving `base` unset; assets 404 in production | Set `base: '/repo-name/'` in `vite.config.ts`; verify with production build before launch |
| GitHub Pages + React Router | Using `BrowserRouter` without 404 fallback | Use `HashRouter` for simplicity, or add `404.html` copy of `index.html` for clean URLs |
| GitHub Pages + Custom Domain | Forgetting to commit a `CNAME` file; domain resets on next push | Include `CNAME` in the `public/` folder so Vite copies it to `dist/` on every build |
| Google Fonts CDN | Loading multiple weights/styles; no `<link rel="preload">` | Self-host fonts; preload only the WOFF2 files used above the fold; use `font-display: optional` |
| Motion/Framer Motion | Top-level import pulls entire library into main chunk | Import specific components; wrap below-fold sections in `React.lazy` |

---

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| `backdrop-filter: blur()` on repeated cards | Scroll jank on laptops, severe lag on mobile | Use blur only on a single overlay; simulate glow with opacity-animated pseudo-elements | Any device without discrete GPU |
| Animating `box-shadow` in hover transitions | Paint storms visible in DevTools Performance panel | Animate shadow via opacity on a `::after` pseudo-element instead | Mid-range laptops; Intel integrated graphics |
| Loading all project images on page init | High LCP, slow first paint | `loading="lazy"` on `<img>` or IntersectionObserver-gated src swap | Portfolio with more than 4 project images |
| Variable font with 6+ registered axes loaded | 100–200 KB font file even for a single weight | Load only the specific weight needed; use a static WOFF2 cut | Any connection slower than WiFi |
| Scroll event listener for parallax | Main thread blocking; parallax stutters | Use CSS scroll-driven animations or `IntersectionObserver` (never `addEventListener('scroll', ...)` for parallax) | Any device; immediately noticeable |

---

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Scrolljacking (overriding native scroll behavior) | Disorienting; actively harmful per NNGroup research | Never override native scroll; let browser scroll natively; use scroll-triggered, not scroll-controlled animations |
| Entrance animations that hide content until triggered | Users waiting to read; punished for scrolling fast | Elements should be readable immediately; animation is decoration, not gating |
| No visible hover state on project cards | Recruiters don't realize cards are clickable | Clear cursor change + border/shadow shift on hover; add `aria-label` to interactive cards |
| Contact section buried at the bottom with no fast-access link | Recruiter wants to reach out, can't find how | Sticky nav with "Contact" link; email address visible and copyable without clicking through |
| Animated page transitions that delay navigation | Clicking "back" on a project detail takes 600 ms | Keep page transitions under 300 ms; prefer exit animations that run concurrently with navigation, not before it |

---

## "Looks Done But Isn't" Checklist

- [ ] **Animation system:** Check that every animated element has a `prefers-reduced-motion` fallback — verify by toggling the OS setting, not just checking the CSS file
- [ ] **GitHub Pages deploy:** Verify by opening the deployed URL on a mobile device with cache cleared — not just confirming the Actions workflow passed
- [ ] **Routing:** Test direct link to a project detail page (copy URL, paste in new tab) — not just clicking the card from the homepage
- [ ] **Font loading:** Load the live site on a throttled 3G connection in DevTools and check for visible layout shift in the heading area
- [ ] **Responsive layout:** Open the site in Safari on a real iPhone, not Chrome DevTools mobile simulation
- [ ] **Dark theme contrast:** Run axe or Lighthouse accessibility audit on the deployed site — dark text on dark backgrounds often passes a visual check but fails WCAG 4.5:1 ratio
- [ ] **Data content model:** Add a dummy project entry to the data file and verify it renders correctly without touching any markup
- [ ] **SEO:** Run `view-source:` on the deployed URL and confirm the `<title>`, `<meta name="description">`, and at least one Open Graph tag are populated with real content (not "Vite + React App")
- [ ] **LCP:** Run Lighthouse mobile audit on the deployed URL with no local caching — verify LCP is under 2.5 seconds

---

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Wrong `base` path on first deploy | LOW | Fix `vite.config.ts`, rebuild, push — 15-minute fix |
| `BrowserRouter` with no 404 fallback shipped live | LOW | Add `404.html`, switch to `HashRouter`, redeploy |
| `prefers-reduced-motion` not implemented after all animations built | HIGH | Must audit every animated component; refactor animation system to accept reduced-motion flag; 2–4 hours |
| LCP above 3 seconds due to un-split animation library | MEDIUM | Add `React.lazy` boundaries, run bundle analysis, split animated sections — 2–3 hours |
| CLS from font swap after launch | MEDIUM | Switch to `font-display: optional`, add preload hints, add `size-adjust` fallback — 1–2 hours |
| Content completely stale 12 months later | MEDIUM | Update data files (30 min) but requires mental context-switching to revisit old code |
| Glow animations causing jank, discovered post-launch | HIGH | Refactor all `box-shadow` animations to pseudo-element opacity pattern; likely 4–8 hours across all components |

---

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| Over-animation / animation fatigue | Design system / foundation | Full-page scroll test before adding any new section |
| GitHub Pages base path | Deployment setup (first CI push) | Blank-page check on live URL immediately after first deploy |
| SPA routing 404s | Project setup / routing architecture | Direct URL test and browser back-button test |
| Animation library LCP impact | Foundation / bundle architecture | Lighthouse mobile on initial scaffold, before content is added |
| Font CLS | Typography setup | Lighthouse CLS check on throttled connection during design phase |
| Glow/blur repaint cost | Visual design implementation | DevTools Performance recording with CPU 6x throttle |
| Missing `prefers-reduced-motion` | Animation system foundation | OS reduced-motion toggle test after each animated section |
| Content staleness | Data modeling phase | Schema simplicity review; README update friction audit |
| SEO invisibility | Framework/stack selection | `view-source:` check on first production deploy |
| Responsive breakage | Per-section build | Safari iOS test after each section is marked complete |

---

## Sources

- [Animation performance and frame rate — MDN](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Animation_performance_and_frame_rate)
- [The Web Animation Performance Tier List — Motion Magazine](https://motion.dev/magazine/web-animation-performance-tier-list)
- [Scroll-Triggered Text Animations Delay Users — NNGroup](https://www.nngroup.com/articles/scroll-animations/)
- [Scrolljacking 101 — NNGroup](https://www.nngroup.com/articles/scrolljacking-101/)
- [Too much motion hurts UX — Lordicon](https://lordicon.com/blog/too-much-motion-hurts-ux-heres-why)
- [Motion design mistakes and fixes — LogRocket](https://blog.logrocket.com/ux-design/motion-design-mistakes-and-fixes/)
- [prefers-reduced-motion: Sometimes less movement is more — web.dev](https://web.dev/articles/prefers-reduced-motion)
- [Animation and motion accessibility — web.dev](https://web.dev/learn/accessibility/motion)
- [Deploying a Static Site — Vite docs](https://vite.dev/guide/static-deploy)
- [GitHub Pages SPA routing 404s — community discussion](https://github.com/orgs/community/discussions/64096)
- [spa-github-pages — rafgraph](https://github.com/rafgraph/spa-github-pages)
- [Web Fonts and Cumulative Layout Shift — Sentry](https://blog.sentry.io/web-fonts-and-the-dreaded-cumulative-layout-shift/)
- [Fixing Layout Shifts Caused by Web Fonts — DebugBear](https://www.debugbear.com/blog/web-font-layout-shift)
- [GSAP vs Motion performance comparison — Motion docs](https://motion.dev/docs/gsap-vs-motion)
- [Framer Motion vs GSAP bundle size — pkgpulse](https://www.pkgpulse.com/compare/framer-motion-vs-gsap)
- [Costly CSS Properties — DEV Community](https://dev.to/leduc1901/costly-css-properties-and-how-to-optimize-them-3bmd)
- [CSS blur filter performance issues — Chromium/Firefox bug reports](https://github.com/nextcloud/spreed/issues/7896)
- [Why most scroll animations miss what Apple gets right — Brad Holmes](https://www.brad-holmes.co.uk/web-performance-ux/why-most-scroll-animations-miss-what-apple-gets-right/)
- [Common portfolio mistakes — Creative Bloq](https://www.creativebloq.com/features/8-common-portfolio-mistakes-and-how-to-fix-them)

---
*Pitfalls research for: Animation-heavy personal portfolio, GitHub Pages, dark-futuristic design, data-driven content*
*Researched: 2026-06-13*
