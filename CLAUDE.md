# CLAUDE.md — Muno AI New Website (munoai-next)

Project memory for Claude Code. Read this before making changes.

## What this is
The new cinematic marketing website for munoai.com, replacing the live WordPress site.
Milestone 1 (done): hero + Problem + Solution sections, light/dark themes.
Roadmap item 1 (done): Reports, Recognitions, Team sections + real Footer.
The live WordPress site must never be touched by this project — DNS cutover happens only at the very end.

## Stack (do not swap without asking)
- Next.js 16 (App Router) + TypeScript, fully static output (keep it static — no server components fetching at runtime). We are on 16 deliberately; note `next build` no longer prints the First Load JS table.
- Tailwind CSS v4 (CSS-first config in `app/globals.css` via `@theme` — there is NO tailwind.config file)
- GSAP 3.13 + ScrollTrigger + SplitText (all free), registered once in `lib/gsap.ts` — always import from `@/lib/gsap`, never from `gsap` directly in components
- Lenis smooth scrolling (wired in `components/SmoothScroll.tsx`, integrated with ScrollTrigger)
- Fonts: Space Grotesk (display) + Inter (body) via `<link>` in `app/layout.tsx` — NOT next/font (build environments without network fail otherwise)

## Theming rules (critical)
- Light mode is the DEFAULT. Dark mode = near-black with a blue tint.
- Blue is the BACKGROUND/panel tint only in dark mode (`--color-ink`, `--color-panel`, `--glass-*`, `--glow-a/b`, `--hero-ambient`, `--nav-bg`). Never tint an accent blue.
- Muno GREEN stays the accent colour in BOTH themes — buttons, logo, chips, gradient tips, bars, particles. Alert RED stays the accent for Problem/alerts in both. These live in `--color-brand` / `--color-brand-strong` / `--color-danger` and the derived `--chip-*`, `--track`, `--particle-rgb`, `--grad-tip`, `--selection`, `--btn-shadow*` tokens — never hardcode them.
- All theme values are CSS variables: Tailwind tokens in `@theme`, extended tokens on `:root`, dark overrides under `[data-theme="dark"]` in `app/globals.css`.
- NEVER hardcode colors in components (no `text-red-300`, no `bg-[rgba(...)]`). Use `var(--color-*)` tokens or the helper classes (`.glass`, `.glow-a/.glow-b`, `.veil-bg`, `.bar-track`, `.hero-ambient`, `.nav-blur`).
- Theme state: `data-theme` attribute on `<html>`, persisted in `localStorage("muno-theme")`, initialized by the inline script in `app/layout.tsx` before paint. Toggle lives in `components/ThemeToggle.tsx`.
- Canvas/JS that needs theme colors must read CSS variables (see `ParticleField.tsx` — it observes `data-theme` mutations).

## Motion rules
- Every animation must respect `prefers-reduced-motion: reduce` (check `window.matchMedia` before animating; CSS fallback already in globals).
- Use `useGSAP` from `@gsap/react` with a `scope` ref; return cleanup for SplitText (`split.revert()`).
- `.gradient-text` inside a SplitText target only renders because of the `.gradient-text > *` rule in `globals.css` — SplitText rewraps words into transformed `inline-block` divs that an ancestor's `background-clip: text` cannot paint through. Do not remove that rule.
- Motion must mean something — reveals, attention, state. No decoration-only loops except the subtle card float.
- Target for total added JS is ~200 KB First Load. KNOWN EXCEPTION: we are at **226 KB gzipped** since the Next 16 upgrade (GSAP is a 69 KB chunk of it). Accepted for now; see roadmap item 5. Next 16 no longer prints the size table, so measure by summing the gzipped `<script>` chunks in `.next/server/app/index.html`.

## Copy rules
- Brand spelling is exactly "Mindtraqk" (product) and "Muno AI" (company) — never MindTraqk/mindtraqk in copy.
- Keep the honest, confident tone; numbers used: $1 Trillion, 30%, 5×, 25%, 40%, $500K, 3 months, 12%.

## Commands
```bash
npm run dev     # local dev at :3000
npm run build   # must pass before every commit — it is the CI gate for now
```

## Roadmap (in order)
1. ~~Remaining homepage sections: reports (Deloitte/EY/KPMG quotes), recognitions (NVIDIA Inception, IIT Mandi iHub, Build3, IndianStartupTimes), team, footer with real links.~~ **DONE**
2. Inner pages + Framer Motion page transitions: /mindtraqk, /about, /case-studies, /contact.
3. Mobile nav drawer (accessible, named toggle) — the old site's biggest gap; do not repeat it.
4. Three.js/Spline 3D hero accent (lazy-loaded, optional per performance budget).
5. Performance pass before cutover: lazy-load the below-the-fold sections via `next/dynamic` to pull GSAP out of First Load and get back under the 200 KB budget.
6. SEO: metadata per page, sitemap.xml, robots.txt, 301 map covering all 31 WordPress URLs before cutover.
7. Headless WordPress blog via REST API.
8. MBrain chat widget embed (only after the chat backend is stable).

## Workflow
Every approved change ends with a commit and push. Conventional commit messages (feat/fix/chore/docs). `npm run build` must pass before every commit.

## Definition of done for any PR
Build passes · both themes checked · reduced-motion checked · mobile viewport checked · no hardcoded colors · no console errors.
