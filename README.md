# Anika Mehendiratta — Netflix-Style Portfolio

A streaming-style portfolio for a **Growth, Revenue & Commercial Marketing** leader.
Structure and interaction model follow
[Havcker243/netflix_portfolio](https://github.com/Havcker243/netflix_portfolio);
all content belongs to Anika Mehendiratta.

**Live:** <https://durranianika-ui.github.io/netflix-portfolio/>

---

## Quick start

```bash
npm install
```

```bash
npm run dev
```

The app runs fully without Supabase. No `.env` file is required.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | React 18 + TypeScript (strict) |
| Build | Vite 6 |
| Routing | React Router 6 |
| Data | Supabase JS SDK behind a repository/service layer |
| Assistant | Gemini via a Supabase Edge Function |
| Styling | Custom CSS (no framework) |
| Icons | react-icons |
| Markdown | markdown-to-jsx |

**Why Vite instead of Create React App:** the reference uses `react-scripts`,
whose last release was 2022 and which was removed from the React docs. It pulls
known-vulnerable transitive dependencies. Vite keeps the identical runtime
architecture — SPA, React Router, custom CSS — on maintained tooling.

---

## Architecture

### Flow

```
/                       Streaming intro (skippable, once per session)
  └─ /browse            "Who's Watching?" — 4 personas
       └─ /profile/:id  Persona-specific hero + reordered content rows
            └─ Layout-wrapped routes below
```

### Routes

| Route | Content |
| --- | --- |
| `/` | Animated intro |
| `/browse` | Persona selection |
| `/profile/:personaId` | Persona home — hero + 16 horizontal rows |
| `/experience` | Full timeline, five roles |
| `/achievements` | Commercial KPIs grouped by category |
| `/ota-distribution` | OTA, wholesale, occupancy, direct bookings |
| `/performance-marketing` | Google Ads, Meta, CPL, campaigns |
| `/crm-ai-automation` | CRM, lifecycle, AI workflows |
| `/projects` | All nine case studies |
| `/projects/:id` | Case study detail |
| `/creative-work` | Published media + withheld-media register |
| `/skills` | Competencies + tool wall |
| `/certifications` | Grouped by issuer |
| `/education` | Education, languages, relocation |
| `/ask-anika` | Gemini assistant |
| `/contact` | Contact and availability |
| `*` | 404 |

### Repository pattern

Components never touch Supabase. The chain is:

```
component → useContent() → contentService → repository → Supabase | fallback
```

`src/services/repository.ts` is the only file that calls Supabase. It never
throws and never returns empty: when Supabase is unconfigured, unreachable,
errors, or returns zero published rows, it returns the bundled data from
`src/data/*` with `usingFallback: true`. Both paths return identical domain
types, so **adding credentials later makes the site dynamic with no code
changes.**

```
src/
├── data/           Bundled fallback — CV-derived, the source of truth today
├── services/       repository.ts, contentService.ts, askAnika.ts
├── hooks/          useContent.ts (loading / error / fallback state)
├── lib/            supabaseClient.ts, database.types.ts, asset.ts
├── context/        PersonaContext (session-persistent selection)
├── browse/         Persona gate
├── profilePage/    Hero, ContentRow, ProfilePage
├── components/     Cards, PageHeader, ScrollToTop, RouteFallback
└── pages/          The 13 content routes
supabase/
├── migrations/     SQL for all 15 tables
└── functions/      ask-anika Edge Function
```

---

## Content integrity

The **final CV is authoritative for every fact.** The portfolio PDF is used
only as visual evidence.

### Media conflict rule

`src/data/media.ts` implements this as typed metadata with a `publish` gate.
`publishedMedia` is the only list any UI surface may render.

Each asset records: `title, category, company, approximatePeriod, sourceType,
purpose, verifiedClaims, conflictingEmbeddedText, remediation, caption, publish`.

**Published (5):** the portrait and four Durrani Holiday Homes campaign
creatives — all attributable to a CV-named company, none carrying embedded
claims.

**Withheld (4)** — visible as a register on `/creative-work`:

| Asset | Reason |
| --- | --- |
| "My Key Achievements" infographic | "5,226+ leads" vs CV's 190/month; "5M+ reach" vs CV's 1M+ |
| "AI & Automation" graphic | "50+ AI tools" unsupported; corrupted brand names ("Gernini", "Gitifub") |
| Nestovia Holiday Homes site | Company absent from CV; "99% occupancy" vs CV's 79% |
| Third-party design grid | Cambridge Chapter / LearningPro / Jakwani unverifiable against CV |

Figures are never edited to manufacture agreement with the CV — conflicting
assets are withheld instead. Verified metrics appear as structured text,
separate from imagery.

---

## Supabase setup

The site works without any of this. Follow it when you want editable content.

### 1. Create the project

Sign up at [supabase.com](https://supabase.com), create a project, then copy
**Project URL** and **anon public key** from Settings → API into `.env.local`:

```bash
cp .env.example .env.local
```

### 2. Run migrations

```bash
npm i -g supabase && supabase link --project-ref <your-ref> && supabase db push
```

This creates all 15 tables with the shared envelope (`sort_order`, `published`,
`created_at`, `updated_at`), indexes, `updated_at` triggers, and row-level
security: anon can read published rows only; writes require authentication.

### 3. Seed content

Tables start empty, which is a valid state — the app serves bundled data until
rows exist. Add rows via the Supabase table editor; each table mirrors the
matching file in `src/data/`.

### 4. Upload media

Create a public Storage bucket named `media`, upload your files, then set each
row's path column to the public URL. Until then, files in `public/media/` are
served directly.

### 5. Deploy the Edge Function

```bash
supabase functions deploy ask-anika
```

### 6. Add secrets

```bash
supabase secrets set GEMINI_API_KEY=your-key-here
```

Get a key at [aistudio.google.com](https://aistudio.google.com/app/apikey).
**Never put this in a `VITE_*` variable** — anything prefixed `VITE_` is
compiled into the public bundle. The browser only ever calls
`/functions/v1/ask-anika`; the key stays server-side.

Optionally restrict origins:

```bash
supabase secrets set ALLOWED_ORIGINS=https://durranianika-ui.github.io
```

---

## Deploying

### Vercel

Import the repo at [vercel.com/new](https://vercel.com/new). Vite is
auto-detected — build `npm run build`, output `build`. Add `VITE_SUPABASE_URL`
and `VITE_SUPABASE_ANON_KEY` in Settings → Environment Variables if using
Supabase. Leave `VITE_BASE_PATH` unset.

### GitHub Pages

```bash
npm run deploy:pages
```

Builds with `VITE_BASE_PATH=/netflix-portfolio`, copies `index.html` to
`404.html` so client-side routes resolve on deep links, and force-pushes
`build/` to the `gh-pages` branch.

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

## Accessibility

Semantic landmarks, skip link, visible focus rings, keyboard-scrollable rows
(arrow keys), Escape-closable drawer with body-scroll lock, ARIA labels on
icon-only controls, `aria-live` on the assistant log, and full
`prefers-reduced-motion` support — the intro resolves instantly and all
animation is disabled.

## Adding your own media

Drop files in `public/media/`, then add an entry to `src/data/media.ts` with
`publish: true` and a caption naming the company and period.
