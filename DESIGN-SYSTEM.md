# Koenig Solutions — Website Design System Reference

A reference for building new pages (e.g. a new landing page) that look and feel consistent with the rest of koenig-solutions.com. This covers the stack, visual tokens (color/type/spacing), layout conventions, and the reusable UI patterns the site already uses.

## 1. Stack

- **Next.js (App Router)** + **TypeScript**, one folder per route under `app/`.
- **Tailwind CSS v4** — tokens are declared in `app/globals.css` via `@theme` blocks (no `tailwind.config.js`; Tailwind v4 reads CSS custom properties directly).
- Pages are large, mostly single-file client components (`'use client'`) with inline Tailwind classes; shared pieces live in `components/` at the repo root.
- No component library (no shadcn/MUI/etc.) — everything is hand-built Tailwind + occasional raw `<style>` blocks for page-specific CSS.

## 2. Brand colors

Declared as CSS variables in `app/globals.css` (`@theme inline`), usable as Tailwind utilities like `bg-koenig-blue`, `text-koenig-dark`, etc.

| Token | Hex | Use |
|---|---|---|
| `koenig-blue` | `#0694D1` | Primary brand blue — CTAs, links, icons, active states |
| `koenig-accent` | `#076D9D` | Darker blue — hover state for primary buttons |
| `koenig-dark` | `#053148` | Primary dark navy — headings on light backgrounds, dark card text |
| `koenig-navy` | `#093148` | Dark section backgrounds, hero gradients |
| `koenig-gray` | `#465058` | Secondary text on light backgrounds |
| `koenig-muted` | `#7A8C96` | Tertiary/muted text, captions |
| `koenig-light` | `#F0FAFF` | Very light blue section backgrounds |
| `koenig-border` | `#DEDEDE` | Default light-mode borders |

Extended scales used on darker "tech"-style pages (microsoft, agentic-ai, etc.):
- **Deep scale** (near-black navy, for hero/dark sections): `deep-950 #020F18` → `deep-400 #0E4F72`
- **Sky scale** (brighter accent blue, for glows/gradients): `sky-600 #0694D1` → `sky-200 #A8E5FF`
- **Ice scale** (near-white tint): `ice-100 #E4F7FF` → `ice-400 #71C7F5`

**Google/brand-accurate badges** use literal hex, not tokens: `#4285F4` blue, `#EA4335` red, `#FBBC05` yellow, `#34A853` green (see `app/courses/az-104/page.tsx` Google rating badge, or `app/about/student-feedback/page.tsx`).

Stars/ratings: `text-yellow-400` / `text-yellow-500` (plain Tailwind yellow, not a brand token).

## 3. Typography

- **Font**: `GT Walsheim Pro` (aliased as `GTWalsheimPro` for some legacy pages) — self-hosted via `@font-face` in `globals.css`, weights 400/500/700. It's the `--font-sans` / `body` default; you don't need to set it explicitly.
- No serif/mono fonts anywhere on the marketing site.
- **Scale convention for hero titles**: mobile-first, scaling up at `sm:` and `lg:` —
  ```
  text-2xl sm:text-3xl lg:text-4xl font-bold   (H1)
  text-sm text-white/50                         (hero meta/supporting text)
  ```
- **Body copy**: `text-base leading-relaxed text-white/70` (dark bg) or `text-koenig-gray` / `text-koenig-muted` (light bg).
- On `about-page`/`vc-page`-classed sections, there's a global mobile-only override in `globals.css` that shrinks `text-5xl/4xl/3xl/2xl/xl/lg` further on screens <640px — check that block before assuming a text size renders at full size on mobile.

## 4. Spacing & breakpoints

- **Mobile-first**, two breakpoints matter most: `sm:` (≥640px) and `lg:` (≥1024px). `lg:` is the real desktop/mobile split for nav and hero layout (e.g. `hidden lg:flex`), `sm:` is used for intermediate tightening (padding/gaps/font-size).
- Page sections are wrapped as `<section className="px-[15px] sm:px-6 py-[15px] sm:py-10">` then an inner `<div className="mx-auto max-w-7xl">` — 15px mobile / 24px desktop horizontal padding, 7xl (1280px) max content width.
- A `page-sections` wrapper class exists on course-detail pages as a semantic marker (20px vertical rhythm between sections on mobile) — treat it as documentation of intent more than a hard utility.
- Cards/pills/badges round aggressively: `rounded-xl` (12px) for cards, `rounded-2xl` (16px) for bigger panels, `rounded-full` for pills/badges/avatars.

## 5. Page anatomy (what a new landing page should have)

Every major landing/course page follows the same skeleton:

1. `<Nav variant="dark|light" />` — shared `components/Navbar.tsx` (see §6).
2. Breadcrumb bar (optional) — `bg-koenig-light`, `text-xs text-koenig-muted`, light-mode strip right under the nav.
3. **Hero section** — dark, on a radial gradient background, e.g.:
   ```css
   background: radial-gradient(ellipse at 55% 40%, #0D3F5A 0%, #071B2E 45%, #040C18 100%)
   ```
   Contains (in order): badges row (vendor/level/GTR) → H1 (with inline level badge) → 1–2 paragraph description → meta row (duration/format/enrolled/rating icons+text) → CTA buttons (primary filled + outline/link secondary) → trust strip (money-back guarantee / "Request more info" / refer-a-friend), all built with small inline SVG icons (`stroke="currentColor"`, 24×24 viewBox, `strokeWidth={2}`), never an icon library import on these pages.
4. **Body sections** on white/light backgrounds (`bg-white` or `bg-koenig-light`), each introduced by a centered or left-aligned heading + one-line subheading, then a card grid (`grid gap-* sm:grid-cols-* lg:grid-cols-*`).
5. **Footer** — shared `components/Footer.tsx` / `components/SiteFooter.tsx` (two variants exist; `SiteFooter` is the one used by the large majority of current pages — grep before picking).

For a **course-detail-style landing page** specifically, this codebase has a full reusable template already: `app/courses/az-104/` (and copies at `app/cisa-training-certification-course/`, `app/iso-27001-lead-implementer-training/`, `app/sap-finance-course/`, `app/agentic-ai-certification/`) — each has an identical `components/` folder (`course-scheduler.tsx`, `download-syllabus-modal.tsx`, `career-outcomes.tsx`, `certification-path.tsx`, `training-type-tabs.tsx`, `audience-cards.tsx`, `sticky-info-tabs.tsx`, `whats-included-carousel.tsx`, `corporate-quote-modal.tsx`, `classroom-booking-modal.tsx`, `course-action-bar.tsx`, `breadcrumb-tech-dropdown.tsx`) just re-skinned per course. If the new landing page is course/offering-shaped, copying one of these folders is faster and more consistent than building from scratch.

## 6. Navigation (`components/Navbar.tsx`)

- Fixed dark header: `background: rgba(6,17,30,0.94)`, bottom border `rgba(255,255,255,0.08)`, gains `shadow-lg shadow-black/30` on scroll.
- Logo sits on a white rounded chip (`background:#fff; border-radius:6px; padding:8px`).
- Desktop nav links live inside a glass pill (`backdrop-filter: blur(24px) saturate(200%)`, `border-radius:50px`, soft blue glow box-shadow) — this frosted-pill-nav look reappears everywhere as the primary "glass" motif.
- Mobile: hamburger + a dedicated blue "All Courses" button (`background:#0694D1`, darkens to `#076D9D` when the panel is open) + an expandable full-width search bar that replaces the row.
- Supports `variant="dark"` / `"light"` prop for different hero backgrounds.

## 7. "Glass" / motion visual language

This is the site's signature decorative system, defined once in `globals.css` and reused everywhere via utility classes:

- `.kglass-dark` / `.kglass-light` / `.kglass-banner` — frosted glass cards with an **animated conic-gradient border** that rotates via `@property --glow-angle` + `glowRotate` keyframes (border looks like it's slowly spinning light). Use for premium/featured callouts.
- `.glass-card` / `.glass-card-light` — simpler static frosted cards (blur + subtle border + hover brighten), used for dark-section content tiles.
- `.gradient-text` / `.gradient-text-alt` / `.gradient-text-warm` / `.text-shimmer` — gradient or animated-shimmer text, always built from the blue→sky→ice gradient family.
- `.section-badge` — small uppercase pill label (`Vendor`, `New`, category tags): `rounded-full`, `bg-rgba(6,148,209,0.12)`, 1px blue border, 12px uppercase letter-spaced text in `#60CEFA`.
- `.btn-primary` / `.btn-outline` — the canonical button pair on dark "tech" pages: primary is a blue gradient pill with a glow shadow that intensifies + lifts 1px on hover; outline is a translucent navy pill with a blue border that only brightens on hover.
- Dotted/grid backgrounds: `.dot-pattern`, `.blueprint-bg` / `.bg-blueprint-lines` — faint blue dot or graph-paper grid overlays for hero/dark sections.
- Standard keyframes available site-wide: `float`, `fadeUp`, `pulseRing`, `spinSlow`, `scrollX` (marquee), `textShimmer`, `aurora`, `bounceSlow`, `shimmerSlide`.

**On the plain marketing pages** (homepage, course pages) the equivalent look is done ad hoc with inline `style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)' }}` rather than the `.kglass-*` classes — both approaches exist; prefer the `.kglass-*`/`.glass-card` utility classes for new dark-section work since they're already named and reusable.

## 8. Buttons & CTAs — conventions actually in use

- **Primary filled**: `rounded-lg bg-koenig-blue px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-koenig-blue/30 transition hover:bg-koenig-accent` (course hero CTAs), or the dark-page `.btn-primary` gradient pill described above. Pick one family per page, don't mix.
- **Secondary/outline**: transparent or `rgba(9,49,72,0.4)` background, `1px solid` blue-tinted border, text white/blue, brightens on hover (no fill-swap).
- **Tertiary/link-style**: no background, `text-[#4dbfef]` (or `text-koenig-blue`) with a small inline SVG icon, `hover:text-white` or `hover:text-koenig-accent` — used for "Request More Info", cross-links, etc.
- Icons are inline SVGs, not an icon package, except a handful of pages that import `lucide-react` (e.g. az-104 uses `Globe` from lucide-react in one spot) — inline SVG is the dominant convention; lucide-react is acceptable but not the default.
- Mobile CTA rows frequently go `flex flex-row gap-3` with `flex-1 sm:flex-none whitespace-nowrap` on each button so two CTAs sit side-by-side even on narrow screens instead of stacking.

## 9. Cards, badges, pills — recurring shapes

- **Rating/trust pill**: white or dark translucent pill, `rounded-full`, icon/avatar + bold number + muted supporting text, e.g. `★★★★★ 4.9/5 (18,400+ reviews)`. When two different rating sources appear together (e.g. internal rating + Google), label the first one explicitly ("Course reviews") so they don't read as duplicates — this was a real fix made on the az-104/home hero.
- **Google rating badge** (reusable pattern): white pill, multi-color "Google" wordmark spelled out in individual colored `<span>`s (see §2 hex values), 4.5 stars, numeral, **no review count** (Koenig doesn't expose a public Google review count) — only render as a clickable `<a>` once a real Google Business Profile URL exists; otherwise render as an inert `<div>` with a `// TODO (content)` placeholder. Never fabricate a URL or number.
- **Avatar stack**: overlapping circular images, `-space-x-2`, `1px solid rgba(255,255,255,0.7)` ring, descending `z-index` so the leftmost avatar sits on top.
- **Level/category badge**: small rounded-full pill, colored border + 20%-opacity tinted background + matching text color (e.g. green for "Guaranteed-to-Run", blue for vendor/level).
- Cards generally: `rounded-xl` or `rounded-2xl`, soft colored shadow rather than a hard border on hover (`hover:shadow-[0_8px_24px_rgba(6,148,209,0.16)]`), 1–1.5px tinted border at rest.

## 10. Forms / lead-capture pattern

Every inline lead-gen form (email-gate modals, "email me details" boxes, newsletter strips) follows the same shape: icon-in-rounded-box on the left, two-line copy (bold title + muted one-line description) to its right, then a single input + button row below — input and button share one bordered container (`flex items-center gap-1 rounded-lg border p-1`) so they visually read as one control. No real backend call in most of these — they're client-side `setState`-driven reveal/submit flows (see `course-scheduler.tsx`'s demo-video email gate, or `download-syllabus-modal.tsx`).

## 11. Content conventions worth copying

- Never fabricate data. If a real value (URL, ID, stat) doesn't exist yet, add an empty-string/placeholder constant with a `// TODO (content): ...` comment and conditionally render inert UI — don't invent a plausible-looking number or link.
- Stat rows (e.g. "1M+ Certified", "95% Pass Rate", "33+ Years") recur across many sections of the homepage — before adding a new trust-stat row to a new page, check it isn't just repeating the same three numbers again lower on the same page.
- Mobile hero layouts should stay short: multiple stacked badge/trust rows before the fold reads as "lengthy" — prefer combining or dropping a row over stacking a fourth one.

## 12. Key files to open before building a new page

| Purpose | File |
|---|---|
| Design tokens (colors/fonts/shadows/animations) | `app/globals.css` |
| Primary nav | `components/Navbar.tsx` |
| Footer | `components/SiteFooter.tsx` (check `components/Footer.tsx` too — two exist) |
| Full homepage hero + sections reference | `app/(home)/page.tsx` |
| Full course-landing-page template | `app/courses/az-104/page.tsx` + `app/courses/az-104/components/*` |
| Product/LMS marketing page reference | `app/learnova/page.tsx` |
| Reusable course card | `components/NewCourseCard.tsx` / `components/RelevantCourseCard.tsx` |
| Lead-capture modal pattern | `components/RequestInfoModal.tsx`, `app/courses/az-104/components/download-syllabus-modal.tsx` |

---
*Generated from the current state of the codebase (Dec 2026) — treat file paths/classes as a snapshot, not a guarantee; verify against the live code before relying on specifics that may have since changed.*
