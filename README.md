# TIPSES Upskilling Inc. — website

Production Next.js build of the Claude Design handoff **"TIPSES Homepage Concept"** (HTML prototypes: Home, About, Programs, Workshops, Impact, Contact, shared header and footer). Layout, type and spacing were matched against the prototypes rendered in a browser; at 1440px and 390px every section height matches the prototype to within a few pixels (see _Deviations_ for the intentional differences).

## Run it

Requires Node.js ≥ 20.9 (built with Node 22.23.5).

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

| Script                            | What it does                                              |
| --------------------------------- | --------------------------------------------------------- |
| `npm run dev`                     | Dev server (Turbopack)                                    |
| `npm run build` / `npm start`     | Production build / serve (all routes prerender as static) |
| `npm run lint`                    | oxlint, type-aware (via oxlint-tsgolint / TypeScript 7)   |
| `npm run format` / `format:check` | oxfmt (also sorts Tailwind classes)                       |
| `npm run typecheck`               | `tsc --noEmit` (TypeScript 7)                             |

### Environment variables (`.env.example`)

| Variable               | Purpose                                                                                                                              |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and robots. Default `https://tipses.ca`                                                          |
| `RESEND_API_KEY`       | Resend API key. Without it, **dev** logs submissions to the console and **production** shows an error asking people to email instead |
| `CONTACT_TO_EMAIL`     | Recipient of all form submissions. Default `skill@tipses.ca`                                                                         |
| `CONTACT_FROM_EMAIL`   | Sender address. Must be on a domain verified in Resend                                                                               |

## Routes

| Route            | Source                                                                                                                                                      |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`              | `src/app/page.tsx` — hero ("growth" layout), paths, about, programs (filterable), why, workshops (accordion), impact, contact form                          |
| `/about`         | `src/app/about/page.tsx`                                                                                                                                    |
| `/programs`      | `src/app/programs/page.tsx` — supports deep links `#p-{id}` (opens that program) and `#digital-ai`, `#labour-relations`, `#leadership-governance` (filters) |
| `/workshops`     | `src/app/workshops/page.tsx` — format filter + "Register interest" dialog                                                                                   |
| `/impact`        | `src/app/impact/page.tsx`                                                                                                                                   |
| `/contact`       | `src/app/contact/page.tsx` — full inquiry form (`#inquire`)                                                                                                 |
| `/design-system` | Living token and component reference. `noindex`, excluded from `sitemap.ts` and disallowed in `robots.ts`                                                   |

Titles use the template `%s · Tipses` from the root layout. Home sets an absolute title (`Filling the skills gap · Tipses`), because a layout's template doesn't apply to the page in its own segment.

## Project structure

```
src/
  app/
    layout.tsx            Root layout: fonts, ThemeProvider, header, footer, Toaster, skip link
    globals.css           Tailwind v4 @theme tokens, shadcn variables, custom utilities
    page.tsx, */page.tsx  Route pages (server components; content + metadata via src/lib/content)
    actions/forms.ts      Server Actions: zod validation + Resend email
    sitemap.ts, robots.ts
  components/
    ui/                   shadcn/ui components (restyled through cva variants and base classes)
    site/                 Site chrome and primitives: header, footer, RichText/Accent, cards,
                          Reveal (scroll reveal), FilterChips, MediaFrame, Breadcrumb, PlaceholderNote…
    sections/             Page sections (home/*, programs/*, workshops/*, why-section, cta-band)
    forms/                InquiryForm, RegistrationForm, TextField, RadioCard, FormSuccess
  content/                Typed content (see below)
  lib/
    content/              Async content getters per domain ("use cache" + cacheTag) — the CMS swap point
    format.ts             Display formatting for raw content (dates, locations, fees, numbers, address)
    schemas.ts            zod schemas shared by client forms and server actions
    fonts.ts              next/font: Bricolage Grotesque, Instrument Sans, Instrument Serif
    site.ts               Site URL / name
public/images, public/icons   Local copies of all prototype imagery
```

## Where content lives (and how to plug in a CMS)

Content is split by **concern**. Each concern has its own typed source in `src/content/`, its own getters in `src/lib/content/` and its own cache tag. A CMS can therefore own each part independently: an editor changing a seminar date doesn't touch page copy, and vice versa.

| Concern                                                       | Source (`src/content/…`)                                                 | Getter (`@/lib/content`)                                                      | Cache tag              | Used by                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ---------------------- | ----------------------------------------- |
| **Workshop schedule**: dates, locations, fees                 | `schedule.ts` (`WorkshopSession[]`)                                      | `getWorkshopSessions()`, `getWorkshopListings()`                              | `content:schedule`     | Home accordion, Workshops cards           |
| **Organization profile**: email, phone, address, social links | `organization.ts` (`Organization`)                                       | `getOrganization()`                                                           | `content:organization` | Footer, Contact page, form error messages |
| **Metrics**: reach figures                                    | `metrics.ts` (`Stat[]`, numeric values)                                  | `getReachStats()`                                                             | `content:metrics`      | Home, Impact                              |
| Catalog: programs, categories, workshops                      | `catalog/programs.ts`, `catalog/workshops.ts`                            | `getProgramCatalog()`, `getWorkshopCatalog()`                                 | `content:catalog`      | Header menu, Home, Programs, Workshops    |
| Page copy (editorial)                                         | `pages/*.ts` (home, about, programs, workshops, impact, contact, shared) | `getHomePage()`, `getAboutPage()`, `getFormContent()`, `getSharedSections()`… | `content:pages`        | Each route                                |
| Testimonials                                                  | `testimonials.ts`                                                        | `getTestimonials()`                                                           | `content:testimonials` | Home, Impact                              |
| Navigation copy                                               | `navigation.ts`                                                          | `getNavigation()`                                                             | `content:navigation`   | Header, footer                            |
| Media                                                         | `media.ts`                                                               | (referenced by page copy)                                                     | —                      | Images                                    |
| Content model                                                 | `types.ts`                                                               | —                                                                             | —                      | Everything                                |

How the separation works:

- **Catalog vs schedule.** A workshop's description lives in the catalog. Each scheduled run is a separate `WorkshopSession { workshopId, startDate, endDate, location, fee }`. `getWorkshopListings()` joins every catalog workshop with its next session, earliest date first and TBA last. Adding a second run of a seminar is just another session entry. A `null` date, location or fee renders as "TBA", or is hidden in the case of the fee.
- **Raw data, formatted at render.** Dates are ISO strings, fees are `{ amount, currency, unit }`, stats are numbers, and the address is structured. `src/lib/format.ts` renders them: "Mar 8–12, 2027", "Lagos, Nigeria", "USD 1,500 per participant", "2,000", "Toronto, Ontario, Canada". The CMS therefore never stores display strings. The design-system page has a sample of each format.
- **Socials name the platform only.** `{ platform: "x" | "youtube" | "instagram", label, url }`. The icon is chosen in code. A `null` phone, or an empty socials list, hides those elements.
- **The Home placeholder note is data-driven.** It shows only while a featured session is missing a date, location or fee.
- **Metadata** (`generateMetadata`) reads titles and descriptions through the same getters.

To move to a CMS or API, re-implement the getters of a domain module (for example `src/lib/content/schedule.ts`) so they return the same types. Components don't change. To refresh content on publish, point a CMS webhook at a route handler that calls `revalidateTag(contentTags.schedule)` (or the tag for whichever domain changed).

`RichText` strings support one inline mark: `*text*` renders as the italic Instrument Serif accent used in headings, so editors can control the accent words.

## Design tokens

Defined in `src/app/globals.css`:

- **Brand colours (Tailwind colours):** `rose #CB2957`, `blush #EDAFB8`, `blush-50 #FDF1F3`, `wine #8A1F3D`, `ink #000`, `paper #FFF`, `mist #EEE`, `line #DDD`, plus the grey ramp `gray-950 … gray-400` used in the prototypes.
- **shadcn variables:** `--background`, `--primary` (black), `--secondary`/`--muted`/`--accent` (mist), `--brand` (rose), `--border`/`--input` (line), `--ring`, `--radius` (14px). A `.dark` set is defined too.
- **Fonts:** `font-display` (Bricolage Grotesque), `font-sans` (Instrument Sans), `font-serif` (Instrument Serif). They come from the `next/font` CSS variables.
- **Radii:** `rounded-field` 14, `-tile` 20, `-card` 24, `-panel` 28, `-media` 32, `-band` 36.
- **Shadows:** `shadow-card-hover`, `-menu`, `-dropdown`, `-header`, `-rose-glow`. **Easing:** `ease-out-soft`.
- **Utilities for repeated styles:** `site-container`, `grid-fit-{n}` / `grid-fill-{n}` (intrinsic `repeat(auto-fit, minmax(min(100%, n px), 1fr))` grids), `section-y{,-md,-sm}`, `eyebrow`, and the type scale `text-hero`, `text-h1`, `text-h2-xl`, `text-h2-lg`, `text-h2`, `text-statement`, `text-lead`.
- **Variants:** Button (`default`, `brand`, `brand-inverse`, `inverse`, `outline`, `outline-light`, `underline`, `link`, `chip`; sizes `lg`, `default`, `sm`, `block`, `chip`, `chip-sm`…) and Badge (`default`, `outline`, `pill`, `outline-light`, `blush`) are defined with `cva` in the shadcn files.

`html` uses `line-height: normal` (the prototype's browser default) instead of Tailwind preflight's 1.5. That is what makes spacing match the prototype to the pixel.

## Exact installed versions

| Package                                       | Version                                 |
| --------------------------------------------- | --------------------------------------- |
| next                                          | 16.4.6                                  |
| react / react-dom                             | 19.3.1 / 19.3.1                         |
| typescript                                    | 7.0.2                                   |
| tailwindcss / @tailwindcss/turbopack          | 4.3.5 / 4.3.5                           |
| shadcn (CLI + `shadcn/tailwind.css`)          | 4.23.0 — style `radix-nova`, base Radix |
| radix-ui                                      | 1.8.1                                   |
| next-themes                                   | 0.4.6                                   |
| react-hook-form                               | 7.92.0                                  |
| zod                                           | 4.6.7                                   |
| @hookform/resolvers                           | 7.0.9                                   |
| resend                                        | 6.39.0                                  |
| class-variance-authority                      | 0.7.1                                   |
| cn                                            | 0.5.2                                   |
| lucide-react                                  | 1.80.0                                  |
| sonner                                        | 2.0.8                                   |
| tw-animate-css                                | 1.4.0                                   |
| oxlint / oxlint-tsgolint / oxfmt              | 1.95.0 / 7.0.2008 / 0.80.0              |
| @types/react / @types/react-dom / @types/node | 19.3.3 / 19.3.0 / 26.6.10               |

## Deviations from the brief (current docs win)

1. **ESLint replaced by oxlint + oxfmt.** TypeScript 7 is the latest release and Next 16.4 builds with it (via the `tsc` CLI checker). However, typescript-eslint, which `eslint-config-next` depends on, refuses to run on TS ≥ 7 (upstream issue typescript-eslint#10940). As agreed, the project keeps TS 7 and uses oxlint with the `nextjs`, `react`, `jsx-a11y`, `import` and `typescript` plugins, with type-aware rules through `oxlint-tsgolint`. oxfmt handles formatting. A lint override for `src/components/ui/**` disables two rules that shadcn's generated code trips.
2. **shadcn `Form` no longer exists.** In shadcn 4.x the `form` registry item is an empty stub. The current docs build react-hook-form forms with `Field` plus RHF's `Controller`, so that's what `components/forms/*` uses, with `zodResolver` and the same zod schemas re-validated in the Server Actions.
3. **shadcn imports `cn` from the `cn` package** (a compiled clsx + tailwind-merge replacement), not from `@/lib/utils`. `@/lib/utils` re-exports it.
4. **Tailwind loads through `@tailwindcss/turbopack`** (a Turbopack loader in `next.config.ts`), which is what `create-next-app` now generates, rather than PostCSS.
5. **Cache Components is on** (`cacheComponents` + `partialPrefetching`, create-next-app defaults). Content getters use `"use cache"`.
6. **Header nav is a custom disclosure, not shadcn NavigationMenu.** The prototype's About dropdown is anchored to its trigger, while the Programs mega-menu is centred on the whole nav. Plain disclosure buttons (`aria-expanded`/`aria-controls`, Escape and outside-click close) reproduce that layout exactly.
7. **Filter chips** are toggle buttons (`aria-pressed`) inside a `fieldset`. The prototype used `role="tab"` without tab panels.
8. **Home testimonials** reuse the real testimonials from Impact instead of the prototype's placeholders, as you chose. That is why Home's Impact section is about 11px taller at 1440px.
9. **Only the "growth" hero** is built (the prototype default). The "split" and "full-bleed" variants were not implemented, as you chose.

## Open TODOs and placeholders

Search the code for `PLACEHOLDER` and `TODO` to find each of these.

**Content to confirm with the client**

- [ ] Workshop **dates, locations and fees**: every session is TBA (`src/content/schedule.ts`). The Home PLACEHOLDER note disappears automatically once the featured sessions are complete.
- [ ] **Phone number** `+1 800 123-456` looks like a dummy value (`src/content/organization.ts → phone`).
- [ ] **Social profile URLs** are `#` (`src/content/organization.ts → socials`).
- [ ] **Reach statistics** (2,000+ trained, 120 partners, 20 countries, 200+ workshops) need verification (`src/content/metrics.ts`).
- [ ] **Testimonials**: confirm approval to publish names and roles (Ebenezer Isaac, John Wale, the Nigeria 2025 case study), and that they may also appear on Home.
- [ ] Copyright year is hardcoded "© 2026" (`footer.copyright`).

**Assets**

- [ ] **Logo**: only a 500×138 raster from the old Squarespace site exists. Supply an SVG or high-resolution version (`public/images/tipses-logo.webp`).
- [ ] **Photos** were copied from the current Squarespace CDN. Confirm rights and supply originals; the facilitator photo is only 736px wide.
- [ ] **Toronto skyline** (supplied in chat) and the **office training** photo come from Unsplash. Confirm licence and credit requirements.
- [ ] **Favicon** is still the create-next-app default (`src/app/favicon.ico`). Add brand icons (`icon.png`, `apple-icon.png`).
- [ ] No **Open Graph image** yet. Add `src/app/opengraph-image.(png|tsx)`.

**Engineering**

- [ ] **Resend**: set `RESEND_API_KEY` and a `CONTACT_FROM_EMAIL` on a verified tipses.ca domain. Until then, production forms show an error and dev logs to the console.
- [ ] Consider spam protection on the forms (honeypot, Turnstile or similar) and rate limiting in the Server Actions.
- [ ] **Dark mode** tokens are wired, but the theme is forced to light (`components/site/theme-provider.tsx`) until a dark design exists. Remove `forcedTheme` and add a toggle once it's designed.
- [ ] **CMS**: re-implement the getters in `src/lib/content/*` per domain, and add a webhook route that calls `revalidateTag(contentTags.<domain>)`.
- [ ] **Past sessions**: once real dates exist, filter out sessions whose end date has passed in `getWorkshopListings()` and add `cacheLife("days")` (see the TODO in `src/lib/content/schedule.ts`).
- [ ] The header mega-menu's "Upcoming seminar: Collective Bargaining" card is editorial copy (`src/content/navigation.ts`). It could instead be derived from the next scheduled session.
- [ ] The Claude Design project link was not reachable from the build environment. The implementation follows the exported handoff bundle.
