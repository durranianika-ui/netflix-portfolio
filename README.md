# Anika Mehendiratta — Netflix-Inspired Portfolio

A cinematic, dark-luxury portfolio for a **Growth, Revenue & Commercial Marketing** leader.
UI/UX modelled on [SamalaSumanth0262/netflix_portfolio](https://github.com/SamalaSumanth0262/netflix_portfolio);
**100% of the content comes from `Anika_Mehendiratta_CV_Final.docx`.**

---

## Quick start

```bash
npm install
```

```bash
npm run dev
```

Open <http://localhost:3000>.

> **Node PATH note (this machine):** Node 24 was installed via winget and its directory
> may not be on `PATH` until you restart your terminal. If `npm` isn't found, open a new
> PowerShell window, or prepend:
> `C:\Users\NASEER KHAN\AppData\Local\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_Microsoft.Winget.Source_8wekyb3d8bbwe\node-v24.18.0-win-x64`

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| UI | React 19 + TypeScript (strict) |
| Styling | Tailwind CSS v4 (CSS-first `@theme`) |
| Animation | Framer Motion (component motion), GSAP (intro timeline) |
| Smooth scroll | Lenis, driven by the GSAP ticker |
| Carousels | Embla Carousel |
| Primitives | shadcn/ui pattern over Radix (button, dialog, accordion, badge) |
| Icons | Lucide |
| Video | React Player |
| Deploy | Vercel |

---

## Content integrity

This was the hard constraint on the build, so it's worth being precise about it:

- **Every number, company, platform, partner, certification and date is from the CV.**
  Nothing was invented, and there are no placeholder projects.
- `src/data/*.ts` is the single source of truth. Each file carries a comment naming the
  CV section it came from. Change the data, and the whole site changes.
- The eight featured projects are **lenses on documented CV work**, not new claims. Their
  narrative fields (`tagline`, `overview`, `challenge`, `strategy`, `learnings`) restate
  facts that appear in the CV; every `metrics`/`results` entry is verbatim CV data.
- Where the brief and the CV differed, **the CV won**. Example: the brief said reporting
  went "5 hours → 20 minutes"; the CV says "4–5 hours to 20–30 minutes", so the site says
  the latter.
- The certifications list is the CV's **full** list (a superset of the brief's).

### Two things that need a real asset from you

Both degrade gracefully — nothing is faked in the meantime.

1. **Portrait** — drop a photo at `public/images/portrait.jpg`. Until then, the contact
   page renders an animated monogram rather than a stock photo of someone else.
2. **Showreel** — drop a video at `public/media/showreel.mp4` and React Player takes over
   the "▶ Play Portfolio" button. Until then it plays a **typographic trailer** built from
   your own CV metrics.

The résumé at `public/resume/Anika_Mehendiratta_CV.docx` is a copy of your `.docx`.
If you'd like a PDF download instead, export one, drop it in the same folder, and update
`resumePath` in `src/data/profile.ts`.

---

## Architecture

### Routing

| Route | Content |
| --- | --- |
| `/` | GSAP title-card intro → "Who's watching?" profile gate |
| `/browse` | Hero banner + 15 Netflix-style shelves |
| `/highlights` | Animated KPI dashboard (counters + before/after bars) |
| `/experience` | Five seasons, each expanding into episodes |
| `/projects` | Poster grid |
| `/projects/[slug]` | Full case study — 10 sections (SSG, 8 pages) |
| `/skills` | Streaming rows + verbatim core competencies |
| `/tools` | Marquee + categorised logo wall (41 platforms) |
| `/certifications` | "Recently Released" row + grouped by issuer |
| `/contact` | Portrait, channels, availability |

### Folder structure

```
src/
├── app/                    # routes (App Router)
├── components/
│   ├── intro/              # NetflixIntro (GSAP), ProfileGate
│   ├── layout/             # Navbar, Footer, PageShell, PageHeader
│   ├── hero/               # HeroBanner (parallax), TrailerModal
│   ├── rows/               # CarouselRow (Embla), PosterCard, TitleModal, RowCards
│   ├── metrics/            # Counter, MetricCard
│   ├── highlights/         # DeltaBar
│   ├── experience/         # SeasonSection
│   ├── project/            # ProjectHero, ProjectSections, ProjectGrid
│   ├── tools/              # LogoWall
│   ├── contact/            # Portrait
│   ├── providers/          # LenisProvider
│   └── ui/                 # button, dialog, accordion, badge
├── data/                   # ← CV lives here. Single source of truth.
├── lib/                    # cn(), helpers
└── types/                  # domain models
```

### Data models

`src/types/index.ts` defines `Profile`, `Metric`, `Season`/`Episode`, `Project`,
`SkillGroup`, `Tool`, `Certification`, `RowDefinition`. Rows on `/browse` are declarative —
add a shelf by appending to `browseRows` in `src/data/rows.ts`, no component changes.

### Animation plan

| Surface | Technique |
| --- | --- |
| Intro ident | GSAP timeline (bars → glow → wordmark), click-to-skip, `sessionStorage` so it plays once |
| Profile gate | Framer Motion stagger; selected avatar scales into the transition |
| Hero | `useScroll` + `useTransform` parallax on backdrop (y + scale), content fades out |
| Counters | `animate()` fired by `useInView({ once: true })` |
| KPI bars | Width tween with staggered delay, scaled against the larger value |
| Rows | Embla drag-free track; edge arrows fade in on row hover |
| Poster cards | Scale + shadow lift, shimmer sweep, play/info reveal |
| Modals | Radix Dialog + keyframed overlay/content entry |
| Seasons | Height auto-animated episode expansion via `AnimatePresence` |
| Page scroll | Lenis on a shared GSAP ticker (single RAF loop) |

**Reduced motion is respected throughout** — Lenis is skipped, the GSAP intro resolves
instantly, counters snap to final values, and a global CSS media query neutralises
transitions.

---

## Scripts

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run typecheck
```

---

## Live site

**<https://durranianika-ui.github.io/netflix-portfolio/>**

Hosted free on GitHub Pages from the `gh-pages` branch. The site is a fully static
export (`output: "export"`), so there is no server, no runtime cost, and no usage limit
to worry about.

### Redeploying after a content change

Edit anything under `src/data/`, then:

```bash
npm run build
```

```bash
cd out && git init -b gh-pages && git add -A && git commit -m "Deploy" && git push --force https://github.com/durranianika-ui/netflix-portfolio.git gh-pages
```

Set `NEXT_PUBLIC_BASE_PATH=/netflix-portfolio` before building, or the asset URLs will
point at the domain root and the CSS won't load. On PowerShell:
`$env:NEXT_PUBLIC_BASE_PATH="/netflix-portfolio"`.

### Optional: automate it with GitHub Actions

`.github/workflows/deploy.yml` is written and ready but **not committed** — pushing a
workflow file needs a token with the `workflow` scope, and the credential on this machine
doesn't have it. To enable auto-deploy on every push:

```bash
gh auth login && gh auth refresh -s workflow
```

Then commit the workflow and switch **Settings → Pages → Source** to *GitHub Actions*.

### Optional: Vercel instead

Import the repo at [vercel.com/new](https://vercel.com/new). If you do, remove
`output: "export"`, `basePath`, and `trailingSlash` from `next.config.ts` — Vercel serves
from the domain root and supports the full Next.js runtime.

---

## Build status

`npm run build` passes: 20 routes prerendered, including all 8 project pages via
`generateStaticParams`. First Load JS is ~103 kB shared.
