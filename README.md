# Muno AI — New Cinematic Website

Dark cinematic + green brand rebuild of munoai.com in the company's production stack.

## What's on the homepage

- **Cinematic hero** — SplitText word-by-word headline reveal, canvas particle depth field with mouse parallax, animated glass dashboard cards (focus score count-up, task bar fill, weekly gauge sweep), magnetic-feel CTAs.
- **THE PROBLEM** — pinned scrollytelling section: the headline counts $0 → $1 Trillion as you scroll, red veil intensifies, stat cards pile in (3 months salary / 12% revenue / 40% engineering time).
- **THE SOLUTION** — Mindtraqk feature grid with staggered reveals and hover micro-interactions, demo CTA block.
- **THE REPORTS** — Deloitte / EY / KPMG productivity findings as glass quote cards with a staggered scroll reveal.
- **RECOGNITIONS** — quiet trust strip: NVIDIA Inception, IIT Mandi iHub & HCI Foundation, Build3, IndianStartupTimes as monogram badges (licensed logos drop in later).
- **TEAM** — six glass cards with styled initials as avatar placeholders, staggered reveal.
- **FOOTER** — brand mark, nav to the future inner pages, contact, incubation/backing line, © year. No animation.
- **Light/Dark themes** — light by default, toggle in the navbar (moon/sun). Dark = near-black with a blue background tint; Muno green stays the accent in both themes, red for the Problem section. Choice remembered in the browser.
- **Foundation** — Lenis smooth scrolling, `prefers-reduced-motion` respected everywhere, fully static build.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · GSAP 3.13 (ScrollTrigger + SplitText — free) · Lenis · Space Grotesk / Inter

First Load JS is currently **226 KB gzipped**, over our 200 KB target — a known exception since the Next 16 upgrade, tracked as the performance pass in the roadmap below.

## Run it locally (Windows PowerShell)

```powershell
cd .\munoai-next
npm install
npm run dev
# open http://localhost:3000
```

Production check:

```powershell
npm run build
npm start
```

## Deploy to AWS Amplify (when ready for team preview)

1. Push this folder to a new GitHub repo.
2. AWS Console → Amplify → "Host web app" → connect the repo (it auto-detects Next.js).
3. Every push then auto-deploys to a shareable preview URL.

## Roadmap (next milestones)

1. Page transitions (Framer Motion) + inner pages (Mindtraqk, About, Case studies, Contact) — the footer already links to `/mindtraqk`, `/about`, `/case-studies`, `/contact`.
2. Mobile nav drawer (accessible, named toggle).
3. Three.js / Spline 3D accent in the hero.
4. Performance pass before cutover — lazy-load below-the-fold sections via `next/dynamic` to pull GSAP out of First Load.
5. SEO pass (metadata, sitemap, 301 map for all 31 URLs) before cutover.
6. Headless WordPress blog integration.
7. MBrain chat widget embed (after backend work completes).

The live WordPress site is untouched by any of this until DNS cutover.
