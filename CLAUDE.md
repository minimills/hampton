# Hampton Dental — Project Brief & Standing Rules

**Every session must read this file before writing code and must follow it.**

---

## 0. Status & open items

- Booking page is **out of scope until a later, separate step**. Until then every "Book"
  button links to `/contact` or uses `tel:` — never to `/book`.
- `content-notes.md` and `reference/` were not present in the repo at planning time.
  Real clinic content (name, address, phone, services, team, hours) is therefore
  **placeholder** and marked `TODO(content)`. Replace before launch.
- Placeholder photography must stay visibly marked as placeholder (see §7).

---

## 1. Design reference

Visual reference is **thatch.com** (captured 2026-12-03 at 375px and 1440px).
We follow its **layout rhythm, spacing, type hierarchy, radii, pill buttons and polish**.

**Hard rule — never copy from Thatch:** no text, images, logos, icons, illustrations,
colours or code. Structure and proportion only. All copy is our own dental content.

### Measurements taken from the reference (use these as our rhythm)

| Thing | Reference value | Our token |
|---|---|---|
| Section padding (desktop) | 80px top / 120px bottom on feature bands | `--space-section` 80px / 120px |
| Section padding (mobile) | ~48–64px | `--space-section-sm` |
| Page gutter | 20 / 40 / 60 / 80px at sm / md / lg / xl | `--gutter` |
| H1 | 63px, weight 500, line-height 1.0, tracking -0.01em | `text-display` |
| H2 | 48px, weight 500, lh 1.1, tracking -0.01em | `text-h2` |
| H3 | 25px, weight 500, lh 1.1, tracking -0.02em | `text-h3` |
| Body | 16px, weight 400, lh 1.5 | `text-base` |
| Eyebrow label | ~12–13px, uppercase, tracking ~0.12em | `text-eyebrow` |
| Card radius | 24px | `--radius-card` |
| Buttons / chips | fully rounded (9999px) | `--radius-pill` |
| Section top corners | 48px (bands overlap the band above) | `--radius-band` |
| Small controls | 12px | `--radius-sm` |
| Card shadow | `0 6px 16px rgba(0,0,0,.10)` | `--shadow-card` |
| Hairline shadow | `0 1px 4px rgba(48,43,40,.08)` | `--shadow-subtle` |

The signature move: **alternating cream / off-white bands whose top corners are rounded
48px and which sit slightly over the band above.** Reproduce this with our own colours.

---

## 2. Home page — section map (Thatch → ours)

| # | Thatch section | Our dental version |
|---|---|---|
| 1 | Announcement pill above hero | Announcement bar — new-patient offer / holiday hours. Dismissible, CSS-only on mobile becomes a pill chip. |
| 2 | Sticky nav + dropdowns + "Get started" pill | Sticky nav: logo, Services ▾, Patients ▾, About ▾, Contact, phone number, **Book** pill → `/contact` |
| 3 | Hero: big 2-line headline, sub, 2 CTAs, photo + floating mock cards | Hero: "Dentistry that feels calm." + sub + `Book a visit` / `Call us` + placeholder clinic photo with 2 stacked floating cards (next-available-slot card, treatment-plan card) |
| 4 | "Trusted by 6,000+ companies" + logo strip | "Accepted insurance" / trust strip — insurer wordmarks, **CSS-only infinite loop**, paused on `prefers-reduced-motion` |
| 5 | "You set the budget…" + 3 numbered steps beside a mock | **Numbered 3-step process**: 1 Book → 2 Meet your dentist → 3 Plan your care. Left rule + number, mock card at left. |
| 6 | Alternating split sections (Market, Card) | Alternating split sections: *Preventive care*, *Cosmetic & Invisalign*, *Same-day emergencies*. Image/mock one side, copy + pill link the other, sides alternate. |
| 7 | Dark "Human-first support" bento grid | **Dark band (#672139)**: "Care that looks after you" — bento grid: 1 wide card (nervous-patient care), 1 tall (online booking), 3 small (late hours, finance plans, family appointments) |
| 8 | Metrics row inside dark band | Metrics row on the same dark band: years open, patients cared for, average rating, same-day slots |
| 9 | Full-bleed photo testimonial card | Full-bleed placeholder photo testimonial card — quote, name, role, pill "Read patient stories" |
| 10 | Carrier logo row | Insurance carriers row (cream band) — links to `/insurance` |
| 11 | "Better benefits for businesses of all sizes" card grid | **Audience card grid**: Families, Nervous patients, Teens & braces, Seniors, New to the area, Emergencies — icon, title, line, arrow |
| 12 | Comparison table (brand vs status quo) | Comparison table: **Hampton Dental** vs *A typical high-street practice* — sage ✓ vs muted ⊘, 6 rows |
| 13 | Dark closing CTA band | Closing CTA band (#672139): "Ready when you are." + `Book a visit` / `Call` |
| 14 | Multi-column footer + fine print | Footer on #672139: 4 link columns, clinic address, hours, phone, socials, legal row, regulatory fine print |

---

## 3. Sitemap & navigation

```
/                        Home
/services                Services index
/services/[slug]         One page per service (content collection)
/new-patients            New Patients
/insurance               Insurance & Billing
/emergency               Emergency Care
/about                   About
/team                    Our Team
/faq                     FAQ (accordion)
/contact                 Contact (also the temporary Book target)
/search                  Search (Pagefind)
/privacy                 Privacy Policy
/404                     Not found
```

**Primary nav** (sticky)

- **Services ▾** → Check-ups & Hygiene · Cosmetic Dentistry · Invisalign & Braces ·
  Implants · Emergency Care · *View all services*
- **Patients ▾** → New Patients · Insurance & Billing · FAQ
- **About ▾** → About the practice · Our Team
- **Contact** (plain link)
- Right side: phone number (`tel:`) + **Book a visit** pill → `/contact`

**Footer columns:** Services · Patients · Practice · Get in touch.
Legal row: © · Privacy Policy · Accessibility · Complaints.

**Mobile:** hamburger → full-screen panel, groups as collapsible accordions, phone +
Book pinned to the bottom of the panel.

---

## 4. Design system

### 4.1 Colour tokens (FIXED — never change these values)

```css
--color-primary:       #672139;
--color-primary-hover: #50182B;
--color-primary-soft:  #F6ECEF;
--color-accent:        #3E6B5C;  /* sage: trust badges, checkmarks */
--color-bg:            #FAF7F2;
--color-surface:       #FFFFFF;
--color-bg-alt:        #F2ECE6;  /* alternating bands */
--color-border:        #E4DBD3;  /* DECORATIVE ONLY */
--color-input-border:  #5E5256;  /* all form inputs */
--color-text:          #1F181B;
--color-text-muted:    #5E5256;
/* dark sections & footer */
--color-dark-bg:       #672139;
--color-dark-text:     #FAF7F2;
```

**Rules:** `#E4DBD3` is decorative only — it fails contrast as an input border, so inputs
always use `#5E5256`. On `#672139`, text is `#FAF7F2` only. Sage `#3E6B5C` is for trust
marks and checkmarks, not for body text on cream.

### 4.2 Typography — 2 families, self-hosted

- **Headings / display:** **Fraunces** (variable; axes `opsz`, `wght`, `SOFT`, `WONK`).
  Warm, soft-edged serif — gives the premium, human, trustworthy feel.
  Use `SOFT` ~30, `WONK` 0, weight 500–600.
- **Body / UI:** **Inter** (variable). Neutral, highly legible at small sizes.

Self-hosted via `@fontsource-variable/fraunces` and `@fontsource-variable/inter`.
No Google Fonts CDN. `font-display: swap`, preload the two woff2 files used above the fold.

| Token | Mobile | Desktop | Weight / LH / tracking |
|---|---|---|---|
| `display` | 40px | 64px | 600 / 1.02 / -0.015em (Fraunces) |
| `h1` | 34px | 52px | 600 / 1.06 / -0.015em |
| `h2` | 28px | 44px | 600 / 1.1 / -0.01em |
| `h3` | 21px | 26px | 600 / 1.2 / -0.01em |
| `h4` | 18px | 20px | 600 / 1.3 |
| `body-lg` | 17px | 19px | 400 / 1.6 (Inter) |
| `body` | 16px | 16px | 400 / 1.6 |
| `small` | 14px | 14px | 400 / 1.5 |
| `eyebrow` | 12px | 13px | 600 / 1.2 / 0.12em, uppercase |

Body never below 16px. Measure 60–75ch on prose.

### 4.3 Spacing — 4px base

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 80 · 120 · 160`

- Section padding: `64px` mobile → `80px` top / `120px` bottom desktop.
- Page gutter: `20 / 40 / 60 / 80` at `sm / md / lg / xl`.
- Container max width `1280px`; prose max width `68ch`.
- Card padding `24px` mobile, `32px` desktop. Grid gap `16px` → `24px`.

### 4.4 Radius

`--radius-sm: 12px` · `--radius-card: 24px` · `--radius-band: 48px` (top corners of
alternating bands) · `--radius-pill: 9999px` (buttons, chips, logo frames).

### 4.5 Shadows

```css
--shadow-subtle: 0 1px 4px rgba(48,43,40,.08);
--shadow-card:   0 6px 16px rgba(48,43,40,.10);
--shadow-float:  0 12px 32px rgba(48,43,40,.14);  /* hero floating cards only */
```
No shadow on dark bands — use a 1px `rgba(250,247,242,.12)` hairline instead.

### 4.6 Motion

- Durations: micro `150ms`, standard `250ms`, reveal `350ms`. Easing `cubic-bezier(.4,0,.2,1)`.
- Scroll reveal: opacity 0→1, `translateY(12px)→0`, staggered 60ms. CSS/IntersectionObserver — **no GSAP**.
- Animate only `transform` and `opacity`.
- `@media (prefers-reduced-motion: reduce)` → all animation off, logo loop frozen, final state rendered.

### 4.7 Buttons

- **Primary:** `#672139` bg, `#FAF7F2` text, pill, `16px/44px` min height.
  Hover `#50182B`, active scale `.98`.
- **Secondary:** `#FFFFFF` bg, `#1F181B` text, 1px `#E4DBD3` border, pill.
- **Ghost / link:** text `#672139`, underline on hover.
- Focus ring on all: `2px solid #672139` + `2px` offset (on dark bands `#FAF7F2`).

### 4.8 Accessibility (non-negotiable)

- Contrast ≥ 4.5:1 body, ≥ 3:1 large text and UI borders.
- Every interactive target ≥ 44×44px with ≥ 8px separation.
- Visible focus everywhere — **never** remove focus rings.
- Skip-to-content link as the first focusable element.
- Nav dropdowns and the mobile menu: full keyboard operation, `aria-expanded`,
  `Esc` closes and returns focus. Hover is never the only way to open one.
- Sticky nav must not obscure anchored content (`scroll-margin-top`).
- Icons are SVG (Lucide), never emoji; decorative icons get `aria-hidden="true"`,
  icon-only buttons get an accessible name.
- Forms: visible labels (never placeholder-only), errors next to the field, helper text.
- Every image has meaningful `alt`, or `alt=""` when decorative.
- Test at 375 / 768 / 1024 / 1440. No horizontal scroll. Zoom never disabled.

**Deliberately rejected:** the design-search tool suggested Neumorphism — rejected,
it is flagged `accessibility risk: high` and conflicts with the flat, high-contrast
reference. We use flat surfaces + soft shadows instead.

---

## 5. Tech stack

- **Astro** (latest), `output: 'static'`, **TypeScript** strict.
- **Tailwind CSS** — all tokens above declared as CSS custom properties in
  `src/styles/tokens.css` and mapped into the Tailwind theme. **No raw hex in components.**
- **`<Image />` / `<Picture />`** from `astro:assets` everywhere: responsive `widths`,
  `formats={['avif','webp']}`, `loading="lazy"` except the hero (`eager` + `fetchpriority="high"`),
  always explicit `width`/`height` to protect CLS.
- **Minimal JS.** Islands only for: mobile menu, nav dropdowns, FAQ accordion, search dialog.
  Use `client:idle` (or `client:visible`). The **logo loop is CSS-only**. No JS framework,
  no jQuery, no GSAP.
- Budget: < 50KB JS on the home page; Lighthouse ≥ 95 on all four scores.

---

## 6. Editable content

### 6a. Pages CMS (live)

Editable copy lives in **JSON under `src/data/`**, described by **`.pages.yml`**
at the repo root, and is edited at https://app.pagescms.org without touching code.

**Everything on the built site is CMS-editable** — copy, images, navigation,
footer links and the 404 page.

- `src/data/site.json` — clinic details, Book button label, announcement bar,
  **main menu and dropdowns**, footer columns, footer legal row, small print,
  and the 404 page copy.
- `src/data/home.json` — every home page section including **every image**,
  plus `showPhotoTestimonial` to drop the quote band.

`src/config/site.ts` and `src/config/home.ts` import that JSON and add types
only. Nothing user-facing may be hard-coded in a component.

**Images: media folder is `src/assets/uploads`, never `public/`.** The CMS
stores a path like `/src/assets/uploads/photo.jpg`, and
`src/components/ui/CmsImage.astro` resolves it with `import.meta.glob` so an
uploaded photo still goes through `astro:assets` (AVIF/WebP, responsive
widths, explicit dimensions). A path under `public/` would ship unoptimised.
`CmsImage` renders nothing if the file is missing, so a deleted image cannot
break a page. Every image field has a paired `imageAlt` field.

**Adding a CMS field means adding it to both `.pages.yml` and the JSON.**
Run `python3 scripts/validate-cms.py` — it walks both sides recursively and
fails on a field missing from either, a list/object mismatch, or an image path
outside the media folder. `EDITING.md` is the guide written for the client.

### 6b. Content collections (not built yet)

Longer-form, repeating content will live in `src/content/` so it can be edited
without code.

```
src/content/
  services/     *.md     title, slug, summary, icon, body, price-from, duration, order, featured
  team/         *.md     name, role, credentials, photo, bio, order
  faqs/         *.md     question, answer, category, order
  testimonials/ *.md     quote, name, context, photo, order
  insurance/    *.md     plan name, logo, notes, accepted (bool), order
```

Each collection gets a Zod schema in `src/content/config.ts`. Adding a service file
automatically creates `/services/<slug>` and adds it to the Services index and nav.

---

## 7. Placeholder assets

Until real photography arrives, every photo is a generated placeholder that **visibly
says so** — a cream/maroon tile with the word `PLACEHOLDER` and the intended subject,
in `src/assets/uploads/` (the CMS media folder), listed in `PLACEHOLDERS.md`. Never ship a stock photo of a
real person as if it were our team. Alt text begins `Placeholder: …`.

---

## 8. Integrations

All settings in **one file**: `src/config/integrations.ts`, reading `PUBLIC_*` env vars
with safe defaults. One component each in `src/components/integrations/`.
**Every integration must hide itself or fall back when unconfigured, and the site must
build and work with all of them off.** Never hard-fail on a missing env var.

| Integration | Env | Off behaviour |
|---|---|---|
| Pagefind (search) | `PUBLIC_SEARCH_ENABLED` | Search UI hidden; `/search` shows "search unavailable" |
| Umami (analytics) | `PUBLIC_UMAMI_URL`, `PUBLIC_UMAMI_SITE_ID` | No script emitted |
| Uptime Kuma (status) | `PUBLIC_STATUS_URL` | Footer status badge hidden |
| Easy!Appointments *(later)* | `PUBLIC_BOOKING_URL` | Book buttons fall back to `/contact` + `tel:` |
| Listmonk *(later)* | `PUBLIC_LISTMONK_URL`, `..._LIST_ID` | Newsletter form hidden |
| Invoice Ninja *(later)* | `PUBLIC_INVOICE_URL` | "Pay online" link hidden |

`.env.example` documents every variable. Never commit `.env`.

---

## 9. Folder structure

```
hampton/
├─ CLAUDE.md
├─ astro.config.mjs
├─ tailwind.config.mjs
├─ tsconfig.json
├─ .env.example
├─ PLACEHOLDERS.md
├─ public/
│  ├─ placeholders/
│  ├─ favicon.svg
│  └─ robots.txt
└─ src/
   ├─ config/
   │  ├─ integrations.ts        # ALL integration settings, reads PUBLIC_* env
   │  └─ site.ts                # clinic name, phone, address, hours, nav, socials
   ├─ content/
   │  ├─ config.ts              # Zod schemas
   │  ├─ services/ team/ faqs/ testimonials/ insurance/
   ├─ layouts/
   │  ├─ BaseLayout.astro       # html head, SEO, fonts, skip link
   │  └─ PageLayout.astro       # + announcement bar, nav, footer
   ├─ components/
   │  ├─ ui/                    # Button, Pill, Card, Badge, Eyebrow, Section, Container
   │  ├─ nav/                   # AnnouncementBar, Header, NavDropdown, MobileMenu
   │  ├─ sections/              # Hero, LogoLoop, ProcessSteps, SplitSection,
   │  │                         # BentoGrid, MetricsRow, PhotoTestimonial,
   │  │                         # AudienceGrid, ComparisonTable, CtaBand
   │  ├─ integrations/          # Analytics, SearchDialog, StatusBadge,
   │  │                         # BookingButton, NewsletterForm, PayOnline
   │  └─ Footer.astro
   ├─ pages/
   │  ├─ index.astro  services/index.astro  services/[slug].astro
   │  ├─ new-patients.astro  insurance.astro  emergency.astro
   │  ├─ about.astro  team.astro  faq.astro  contact.astro
   │  ├─ search.astro  privacy.astro  404.astro
   ├─ styles/
   │  ├─ tokens.css             # every design token as a CSS variable
   │  └─ global.css
   └─ scripts/                  # tiny island scripts (menu, dropdown, accordion)
```

---

## 10. Standing rules for every session

1. Read this file first. Follow the colour, type, spacing and radius tokens exactly.
2. No raw hex, no magic spacing numbers in components — tokens only.
3. Never copy Thatch's text, images, icons, logos or code.
4. Mobile-first. Build the 375px layout, then enhance upward.
5. Minimal JS. Prefer CSS. New islands need a justification.
6. Accessibility rules in §4.8 are not optional.
7. Editable copy and images belong in `src/data/` (CMS), never hard-coded in a
   component. Longer repeating content will move to `src/content/`.
8. Every integration must degrade gracefully; the site must build with all of them off.
9. No booking page or `/book` route until that step is explicitly started.
10. Run `npm run build` before claiming anything is done, and report failures honestly.

---

## 11. Build log

**Foundation (complete):** Astro 7 + Tailwind 4 (`@tailwindcss/vite`, CSS-first `@theme`),
TypeScript strict, `@astrojs/sitemap`. Tokens live in `src/styles/tokens.css`; every
colour, type step, radius, shadow and motion value is a named Tailwind utility
(`bg-primary`, `text-h2-lg`, `rounded-band`, `shadow-float`, …).

Built: `BaseLayout` (SEO/OG/canonical/favicon), `PageLayout`, announcement bar,
sticky header with keyboard-accessible dropdowns, full-screen mobile menu with focus
trap, sticky mobile Call/Book bar, burgundy footer, and `ui/` primitives — Button,
Section, Card, Badge, StatItem, SplitSection, LogoLoop, CtaBand, Container, Eyebrow.
`/styleguide` reviews them all and is excluded from the sitemap, robots and Pagefind.

**Checks that must keep passing:** `npm run build`, `npm run check` (0 errors),
no console errors, no horizontal scroll at 375/768/1024/1440, and the contrast table
in §4.8. Note TypeScript is pinned to v5 — `astro check` does not support TS 7 yet.

**Home page (complete):** all sections from §2 — hero with photo panel and three
floating mock cards, direct-billing logo loop, numbered three-step process,
two alternating service splits (one with a rounded image row), dark bento grid
with the metrics row, full-bleed photo testimonial, audience card grid,
first-visit table with sage ticks, closing CTA band. Switch the testimonial off
with `HOME_FEATURES.photoTestimonial` in `src/config/home.ts`.

**Use `<Picture>`, not `<Image>`**, wherever multiple formats are wanted:
`formats` is a Picture prop and `<Image>` silently ignores it.

**Scroll reveal is progressive enhancement.** Content is visible by default;
`.has-js` is set before paint only when motion is welcome, and only then does
`.reveal` start hidden. A JS failure must never blank a section.

**Hero (current form):** a full-bleed background image behind the whole band,
a cream scrim (solid behind the copy, clearing to the right on desktop and
downward on mobile), the copy block sitting high rather than centred, and two
floating mock cards — next visit and direct billing. There is no inset photo
panel. The scrim is what guarantees contrast: verified down to 4.60:1 for body
copy even over a dark photograph, so swapping the placeholder cannot break it.

**Pages CMS is wired.** Before claiming a CMS change works:
`python3 scripts/validate-cms.py` must pass; flipping `showPhotoTestimonial` /
`announcement.enabled` must add or remove those sections from
`dist/index.html`; and an image swapped in `src/data/home.json` must produce
AVIF variants under `dist/_astro/` (proof it stayed in the asset pipeline).

**404 verified:** `/404` builds, returns HTTP 404, and renders with the full
nav and footer.

**Not built yet:** all inner pages, content collections, and the integration
components beyond Analytics and StatusBadge.
