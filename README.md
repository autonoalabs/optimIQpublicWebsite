# OptimIQ Consultus — Public Website

> **Global Expertise | Connected Impact | Optimized Results**

Production-ready, SEO-optimized, bilingual (**English LTR / Arabic RTL**) web application for **OptimIQ Consultus** — connecting GCC and global organizations with pre-evaluated consultants, strategic advisors, project managers, and boutique consulting firms.

---

## Table of Contents

1. [Tech Stack](#1-tech-stack)
2. [Directory Structure](#2-directory-structure)
3. [Architecture & Code Hierarchy](#3-architecture--code-hierarchy)
4. [File-by-File Code Reference](#4-file-by-file-code-reference)
5. [Routing, SEO & Google Search Optimization](#5-routing-seo--google-search-optimization)
6. [Bilingual (EN / AR) & RTL System](#6-bilingual-en--ar--rtl-system)
7. [Database & API Layer (MySQL)](#7-database--api-layer-mysql)
8. [Interactive Calculators & Benchmark Persistence](#8-interactive-calculators--benchmark-persistence)
9. [Brand & Design System](#9-brand--design-system)
10. [Local Setup, Scripts & Testing](#10-local-setup-scripts--testing)
11. [Git Branching Strategy](#11-git-branching-strategy)

---

## 1. Tech Stack

| Layer | Technology | Version / Notes |
|---|---|---|
| Runtime | **Node.js** | `20.x` (pinned in `.nvmrc` and `package.json` `engines`) |
| Framework | **Next.js** (App Router) | `15.5.28` |
| UI Library | **React** / **React DOM** | `19.3.1` |
| Language | **TypeScript** | `^5.7.2` (strict mode) |
| Styling | **Tailwind CSS** + Custom CSS | `3.4.17` |
| Icons | **Lucide React** | `^0.460.0` |
| Validation | **Zod** | `^3.23.8` |
| Database | **MySQL** (`mysql2/promise`) | `^3.11.5` (MySQL 8.0+ compatible) |
| Fonts | `next/font/google` | `Plus Jakarta Sans`, `Inter`, `IBM Plex Sans Arabic` |

---

## 2. Directory Structure

```text
OptimIQ_Public_Website/
├── .env.example                      # Environment variable template (Site URL + MySQL)
├── .eslintrc.json                    # ESLint config (next/core-web-vitals + typescript)
├── .gitignore                        # Ignores node_modules, .next, .env*.local, build artifacts
├── .nvmrc                            # Pins Node.js 20
├── next.config.ts                    # Security headers, compression, AVIF/WebP image config
├── package.json                      # Dependencies, engines (>=20 <21), and npm scripts
├── postcss.config.mjs                # PostCSS plugins (Tailwind CSS + Autoprefixer)
├── tailwind.config.ts                # 11-color brand palette & CSS font-variable mapping
├── tsconfig.json                     # TypeScript compiler config (`@/*` -> `./src/*`)
├── optimiq_public_website_2.html     # Original static HTML reference snapshot
├── README.md                         # Project documentation & Git branching strategy
│
├── db/
│   └── schema.sql                    # MySQL database & 4-table DDL schema
│
└── src/
    ├── app/                          # Next.js App Router (routes, metadata, SEO, APIs)
    │   ├── globals.css               # Tailwind layers, brand CSS variables, sliders, marquee
    │   ├── layout.tsx                # Root SSR layout, fonts, global JSON-LD, Header/Footer
    │   ├── loading.tsx               # App Router route-transition loading spinner
    │   ├── page.tsx                  # `/` Home route + metadata
    │   ├── icon.tsx                  # Dynamic 64x64 Edge-rendered favicon (`/icon`)
    │   ├── opengraph-image.tsx       # Dynamic 1200x630 Edge-rendered OG card (`/opengraph-image`)
    │   ├── manifest.ts               # Web App Manifest (`/manifest.webmanifest`)
    │   ├── robots.ts                 # Dynamic `/robots.txt`
    │   ├── sitemap.ts                # Dynamic `/sitemap.xml`
    │   │
    │   ├── about/page.tsx            # `/about` route + BreadcrumbList JSON-LD
    │   ├── calculators/page.tsx      # `/calculators` route + metadata
    │   ├── certified/page.tsx        # `/certified` route + BreadcrumbList JSON-LD
    │   ├── contact/page.tsx          # `/contact` route + BreadcrumbList JSON-LD
    │   ├── for-clients/page.tsx      # `/for-clients` route + FAQPage & BreadcrumbList JSON-LD
    │   ├── for-consultants/page.tsx  # `/for-consultants` route + BreadcrumbList JSON-LD
    │   ├── for-consulting-firms/page.tsx # `/for-consulting-firms` route + BreadcrumbList JSON-LD
    │   ├── thank-you/page.tsx        # `/thank-you` route (`noindex, nofollow`)
    │   │
    │   └── api/
    │       ├── health/route.ts       # `GET /api/health` — MySQL & schema connectivity check
    │       └── submissions/route.ts  # `POST /api/submissions` — Zod-validated form persistence
    │
    ├── components/                   # Reusable UI & page client components
    │   ├── AboutClient.tsx           # About page UI + visiting card replica
    │   ├── BrandMark.tsx             # `NineArcRiseMark` & `NineDotsTrail` brand SVGs
    │   ├── Calculators.tsx           # `ClientCalculator`, `ConsultantCalculator`, `FirmCalculator`
    │   ├── CalculatorsHubClient.tsx  # Tabbed calculator hub (`/calculators`)
    │   ├── CertifiedClient.tsx       # OptimIQ Certified page UI + seal + 4 tiers
    │   ├── ClientsClient.tsx         # For Clients page UI + calculator + inquiry form + FAQ
    │   ├── ConceptModal.tsx          # Bilingual Executive Concept Notes & Guides modal
    │   ├── ConsultantsClient.tsx     # For Consultants page UI + calculator + application form
    │   ├── ContactClient.tsx         # Contact page UI + direct lines + contact form
    │   ├── FilmPlayer.tsx            # Interactive 16:9 storyboard film player (Films 1–5)
    │   ├── FirmsClient.tsx           # For Consulting Firms page UI + calculator + registration form
    │   ├── HomeClient.tsx            # Home page UI (Hero slider, domains ticker, Selection Gap)
    │   ├── JsonLd.tsx                # `<script type="application/ld+json">` renderer
    │   ├── SiteFooter.tsx            # Global footer with links, contact details, NineDotsTrail
    │   ├── SiteHeader.tsx            # Top utility ribbon, sticky header, Get Started menu, drawer
    │   └── ThankYouClient.tsx        # Query-driven confirmation view (`?type=client|consultant|firm|contact`)
    │
    ├── context/
    │   └── LanguageContext.tsx       # Bilingual `'en' | 'ar'` state, `dir` sync, `localStorage`
    │
    ├── data/
    │   ├── calculators.ts            # Pure benchmark math models & currency/range formatters
    │   └── films.ts                  # Bilingual storyboard scenes for Films 1 through 5
    │
    └── lib/
        ├── db.ts                     # Pooled `mysql2/promise` client & `ensureSchema()` bootstrap
        └── seo.ts                    # `buildPageMetadata()` canonical, hreflang, OG & Twitter helper
```

---

## 3. Architecture & Code Hierarchy

The application follows a **Server-First App Router Pattern**:

1. **Server Layer (`src/app/**/page.tsx`, `layout.tsx`)**
   - Every public page is a Next.js **Server Component** that exports static/dynamic `Metadata` (title, description, canonical URL, `hreflang`, OpenGraph, Twitter) via `buildPageMetadata()`.
   - Server pages inject structured **JSON-LD** schemas (`Organization`, `WebSite`, `FAQPage`, `BreadcrumbList`) directly into SSR HTML before rendering the interactive client view.

2. **Client Layer (`src/components/*Client.tsx`)**
   - Handles stateful UI interactions: hero carousels, storyboard film playback, benchmark calculators, language toggling (`en`/`ar`), modal dialogs, and form validation/submission.

### Component & Data Flow Diagram

```text
src/app/layout.tsx (SSR Root + Fonts + Organization/WebSite JSON-LD)
 └── LanguageProvider (en/ar + dir="ltr"|"rtl" + localStorage)
      ├── SiteHeader
      │    ├── NineArcRiseMark (SVG)
      │    ├── ConceptModal (Clients / Experts / Firms guides)
      │    ├── Get Started Dropdown (Desktop & Mobile RTL-safe)
      │    └── Mobile Drawer (< 1280px)
      │
      ├── <main id="app-main"> -> Route Server Page (Metadata + Page JSON-LD)
      │    ├── /                      -> HomeClient -> FilmPlayer (Film 1)
      │    ├── /for-clients           -> ClientsClient -> FilmPlayer (Film 2), ClientCalculator -> POST /api/submissions
      │    ├── /for-consultants       -> ConsultantsClient -> FilmPlayer (Film 3), ConsultantCalculator -> POST /api/submissions
      │    ├── /for-consulting-firms  -> FirmsClient -> FilmPlayer (Film 4), FirmCalculator -> POST /api/submissions
      │    ├── /certified             -> CertifiedClient -> FilmPlayer (Film 5)
      │    ├── /calculators           -> CalculatorsHubClient -> Client/Consultant/Firm Calculators
      │    ├── /about                 -> AboutClient -> NineArcRiseMark
      │    ├── /contact               -> ContactClient -> POST /api/submissions
      │    └── /thank-you             -> ThankYouClient (Suspense) -> ConceptModal event
      │
      └── SiteFooter
           ├── NineArcRiseMark & NineDotsTrail (SVGs)
           └── Pathway & Company Links
```

---

## 4. File-by-File Code Reference

### `src/lib/`
- **`src/lib/seo.ts`**: Exports `SITE_URL`, `SITE_NAME`, and `buildPageMetadata()`. Automatically sets canonical URLs, `en`/`ar`/`x-default` `alternates.languages`, Googlebot snippet/preview directives, OpenGraph, and Twitter card metadata.
- **`src/lib/db.ts`**: Manages a singleton `mysql2/promise` connection pool (`globalThis.__optimiqMysqlPool`) with `utf8mb4`, `allowPublicKeyRetrieval` support for MySQL 8 `caching_sha2_password`, and `ensureSchema()` which auto-creates the database and all 4 tables if absent.

### `src/data/`
- **`src/data/calculators.ts`**: Contains `CALC_MODEL` constants and pure calculation functions (`calcClients`, `calcExperts`, `calcFirms`), currency formatting (`fmtCurrency`, `formatRange`), and Arabic tier labels (`LEVEL_AR`).
- **`src/data/films.ts`**: Typed bilingual (`en` / `ar`) scene definitions (`time`, `ost`, `vis`, `vo`) for Films `1`–`5`.

### `src/context/`
- **`src/context/LanguageContext.tsx`**: Provides `useLanguage()` (`{ lang, isAr, setLang, toggleLang }`). Initializes from `?lang=ar` query param or `localStorage` (`optimiq_lang`) and synchronizes `<html lang="..." dir="...">`.

### `src/components/`
- **`SiteHeader.tsx` & `SiteFooter.tsx`**: Global navigation chrome with RTL-logical positioning (`end-0`, `text-start`), responsive `xl` desktop nav (`1280px+`) and mobile/tablet drawer (`< 1280px`), Concept Notes trigger, and language switcher.
- **`HomeClient.tsx`**: 4-slide hero showcase, bilingual **Nine Advisory Domains** marquee ticker, Brand Film 1, **The Selection Gap** visual `+` / `=` equation comparison (`THE PROBLEM` vs `WITH OPTIMIQ`), Three Checks verification, and Three Audience Doors.
- **`ClientsClient.tsx`, `ConsultantsClient.tsx`, `FirmsClient.tsx`, `ContactClient.tsx`**: Audience-specific landing pages with accessible `<label htmlFor>`-bound forms, Zod-backed API submission, spinning `Loader2` submit feedback (`aria-busy`), and automatic redirect to `/thank-you?type=...`.
- **`FilmPlayer.tsx`**: Reusable 16:9 interactive storyboard cinema viewport with Play/Pause auto-advance timer (`3200ms`), Next Scene button, progress bar, and direct scene selectors.
- **`Calculators.tsx`**: `ClientCalculator`, `ConsultantCalculator`, and `FirmCalculator` with visible range tracks, `localStorage` state persistence across routes, and live callbacks to attach benchmarks onto forms.
- **`ConceptModal.tsx`**: Accessible modal (`Escape` + backdrop close) for switching between Client, Practitioner, and Consulting Firm guides.

---

## 5. Routing, SEO & Google Search Optimization

Every view from the original single-file static site was split into a dedicated, crawlable SSR route:

| Route | Purpose | Indexable | Structured Data (JSON-LD) |
|---|---|---|---|
| `/` | Executive Overview, Film 1, Selection Gap | Yes | `Organization`, `WebSite` (from Root Layout) |
| `/for-clients` | Client Value Calculator & Mandate Form | Yes | `FAQPage`, `BreadcrumbList` |
| `/for-consultants` | Practitioner Earnings Calculator & Application | Yes | `BreadcrumbList` |
| `/for-consulting-firms` | Firm Win-Back Calculator & Registration | Yes | `BreadcrumbList` |
| `/certified` | OptimIQ Certified Standard & 4 Tiers | Yes | `BreadcrumbList` |
| `/calculators` | Standalone Interactive Benchmark Hub | Yes | — |
| `/about` | Brand Philosophy & Regional Presence | Yes | `BreadcrumbList` |
| `/contact` | Direct Contact Form & Regional Hubs | Yes | `BreadcrumbList` |
| `/thank-you` | Post-Submission Confirmation + Portal Login CTA | **No** (`noindex, nofollow`) | — |

### Technical SEO Endpoints
- `/sitemap.xml` (`src/app/sitemap.ts`) — Lists all 8 indexable public routes with `changeFrequency` and `priority`.
- `/robots.txt` (`src/app/robots.ts`) — Allows all public routes, disallows `/api/` and `/thank-you`, and references `sitemap.xml`.
- `/manifest.webmanifest` (`src/app/manifest.ts`) — PWA metadata and theme colors.
- `/opengraph-image` (`src/app/opengraph-image.tsx`) — Dynamic 1200×630 Edge social preview image.
- `/icon` (`src/app/icon.tsx`) — Dynamic 64×64 Edge favicon.
- **Security Headers** (`next.config.ts`): `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `poweredByHeader: false`.

---

## 6. Bilingual (EN / AR) & RTL System

- Clicking **العربية / English** in the top bar updates `LanguageContext`, sets `<html lang="ar" dir="rtl">` (or `en` / `ltr`), and persists to `localStorage` (`optimiq_lang`).
- **Logical Tailwind Utilities:** Navigation dropdowns and text alignments use `end-0` and `text-start` so menus anchor inward in both LTR and RTL.
- **RTL Marquee:** `globals.css` switches the marquee animation to `marqueeScrollRtl` when `html[dir="rtl"]` is active, and `HomeClient.tsx` renders translated Arabic domain labels.
- **Typography:** `Plus Jakarta Sans` + `Inter` for English and `IBM Plex Sans Arabic` for Arabic, loaded via `next/font/google` for zero CLS.

---

## 7. Database & API Layer (MySQL)

### Schema (`db/schema.sql`)
Database name: `optimiq_consultus` (`utf8mb4_unicode_ci`).

| Table | Source Route | Key Columns |
|---|---|---|
| `client_inquiries` | `/for-clients` | `full_name`, `work_email`, `phone`, `organization`, `need_type`, `domain_area`, `summary`, `planned_budget`, `estimated_value_kept`, `language`, `created_at` |
| `consultant_applications` | `/for-consultants` | `role_type`, `full_name`, `work_email`, `phone`, `experience_years`, `main_domain`, `profile_url`, `starting_tier`, `estimated_upside`, `language`, `created_at` |
| `firm_partnerships` | `/for-consulting-firms` | `firm_name`, `contact_name_title`, `work_email`, `phone`, `need_type`, `primary_domain`, `firm_size`, `estimated_winback`, `language`, `created_at` |
| `contact_messages` | `/contact` | `full_name`, `email`, `phone`, `sender_role`, `message`, `language`, `created_at` |

### API Endpoints
- **`GET /api/health`** (`src/app/api/health/route.ts`)
  - Calls `ensureSchema()` and `SELECT 1`. Returns `200 {"status":"ok","database":"connected"}` or `503 {"status":"degraded","database":"disconnected"}`.
- **`POST /api/submissions`** (`src/app/api/submissions/route.ts`)
  - Validates payloads using a Zod discriminated union (`kind: 'client' | 'consultant' | 'firm' | 'contact'`).
  - Returns `201 {"ok":true,"id":<insertId>,"kind":"..."}` on success, `400` on validation errors, and a safe generic `500` message on server failure.

---

## 8. Interactive Calculators & Benchmark Persistence

The 3 calculators (`ClientCalculator`, `ConsultantCalculator`, `FirmCalculator`) share pure pricing/upside formulas from `src/data/calculators.ts` and persist user selections in `localStorage`:
- `optimiq_calc_clients` (`budget`, `firm`, `type`)
- `optimiq_calc_experts` (`role`, `years`, `days`, `rate`)
- `optimiq_calc_firms` (`size`, `lost`, `why`, `value`)

Adjusting a calculator on `/calculators` and clicking through to `/for-clients#client-req-form`, `/for-consultants#consultant-app-form`, or `/for-consulting-firms#firm-req-form` preserves the calculated benchmark and attaches it to the form submission stored in MySQL.

---

## 9. Brand & Design System

Strictly uses the 11-color **Nine Arc Rise** palette defined in `tailwind.config.ts` and `src/app/globals.css`:

| Token | Hex | Usage |
|---|---|---|
| `deep-teal` | `#0C2E2A` | Primary dark surfaces, header, footer, headings |
| `teal-night` | `#123B34` | Cards on dark surfaces, active nav state |
| `teal-shadow` | `#144D43` | Secondary dark accents, body copy on light |
| `teal-deep` | `#1E6C5D` | Section eyebrows, secondary accents |
| `brand-teal` | `#2E8C77` | Borders, hairlines, outlines |
| `mint` | `#7BD5C2` | Primary CTAs (`btn-mint`), highlights, active badges |
| `mint-light` | `#9FE7D6` | Secondary dark-surface text, hover states |
| `mint-pale` | `#BDF0E3` | Nine Arc Rise bar gradient |
| `near-white` | `#D8F8ED` | Nine Arc Rise bar peak |
| `paper` | `#F4FBF9` | Primary light background surface |
| `mist` | `#DFEFEA` | Alternating light surface & card fills |

---

## 10. Local Setup, Scripts & Testing

### 1. Prerequisites
- **Node.js 20.x** (`node -v`)
- **MySQL 8.0+** running locally

### 2. Environment Configuration
```bash
cp .env.example .env.local
```
Update `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=optimiq_consultus
```

### 3. Install & Run
```bash
npm install
npm run dev       # Clears stale .next cache via predev, then starts dev server
```
Or for production:
```bash
npm run build     # Typechecks, lints, and builds production bundle
npm run start     # Serves production build on port 3000
```

### 4. Available Scripts
| Script | Purpose |
|---|---|
| `npm run predev` | Cross-platform cleanup of `.next` before `next dev` (prevents stale manifest errors) |
| `npm run dev` | Starts Next.js development server |
| `npm run build` | Builds optimized production output |
| `npm run start` | Starts Next.js production server |
| `npm run lint` | Runs ESLint (`next/core-web-vitals`) |
| `npm run typecheck` | Runs `tsc --noEmit` |

---

## 11. Git Branching Strategy

### 1. Overview

This repository follows a simple three-level Git branching strategy to keep development organized and production code stable.

#### Permanent Branches

| Branch | Purpose | Description |
|---|---|---|
| `main` | Production | Contains stable, production-ready code. Only the repository owner can merge or push. |
| `develop` | Integration | Contains completed features merged through Pull Requests. Used for integration and testing before production. |

#### Temporary Branches

Temporary branches are created from `develop` for individual tasks.

| Branch Pattern | Purpose | Example |
|---|---|---|
| `feature/*` | New features | `feature/login-api` |
| `bugfix/*` | Bug fixes | `bugfix/order-api` |

Examples:

```text
main
develop
feature/login-api
feature/payment
bugfix/order-api
feature/delivery
```

### 2. Branching Workflow

#### Step 1: Start a New Task

Every developer must create a separate branch from the latest `develop` branch.

```bash
git checkout develop
git pull origin develop

git checkout -b feature/login-api
```

#### Step 2: Development

Developers work only on their assigned feature or bugfix branches.

Commit and push changes:

```bash
git add .
git commit -m "feat: implement login API"

git push -u origin feature/login-api
```

#### Step 3: Create Pull Request

Once development is completed:

- Create a Pull Request from the feature branch to `develop`.
- Add a meaningful PR title and description.
- Explain the changes made.
- Ensure the code is tested.
- Request a review.

#### Step 4: Review and Merge into Develop

- Review the code before merging.
- Check for bugs and conflicts.
- Merge approved PRs into `develop`.
- Use Squash and Merge to maintain clean commit history.
- Delete the feature branch after merging.

#### Step 5: Integration Testing

After features are merged into `develop`:

- Test the complete application.
- Verify that existing functionality is not broken.
- Fix integration issues through new bugfix branches.
- Do not move untested code into production.

#### Step 6: Production Release

When `develop` is stable and ready for production:

1. Create a Pull Request from `develop` to `main`.
2. Repository owner reviews the changes.
3. Only the repository owner approves and merges the PR.
4. Deploy the application from `main`.

```text
develop → Pull Request → main → Production Deployment
```

### 3. Branch Permission Rules

| Action | Developers | Repository Owner |
|---|---|---|
| Create feature branches | Yes | Yes |
| Push feature branches | Yes | Yes |
| Create PR to develop | Yes | Yes |
| Merge PR into develop | According to review policy | Yes |
| Push directly to develop | No | Yes |
| Create PR to main | Yes | Yes |
| Merge PR into main | No | Yes |
| Push directly to main | No | Yes |
| Production deployment | No | Yes |

### 4. Naming Conventions

Use lowercase names with hyphens.

**Features:**
```text
feature/user-registration
feature/payment-gateway
feature/delivery-api
feature/order-tracking
```

**Bug fixes:**
```text
bugfix/login-validation
bugfix/order-calculation
bugfix/payment-failure
```

### 5. Important Rules

1. Never develop directly on `main`.
2. Never develop directly on `develop`.
3. Always create feature branches from the latest `develop`.
4. Never merge a feature branch directly into `main`.
5. All completed features must go through Pull Requests.
6. Test changes before merging into `develop`.
7. Only the repository owner can merge into `main`.
8. Never force-push to permanent branches.
9. Delete temporary branches after successful merging.
10. Keep Pull Requests focused on one feature or bug fix.

### 6. Quick Workflow Reference

```text
                 main
                  |
             Production
                  |
             (Owner Only)
                  |
               develop
                  |
          Integration Testing
                  |
          -------------------
          |        |        |
       feature  feature   bugfix
       /login   /payment  /orders
          |        |        |
          -------------------
                  |
             Pull Requests
                  |
               develop
```

### 7. Golden Rule

**Developers are responsible for developing and submitting code through Pull Requests. The repository owner is responsible for controlling production releases.**

No untested or unfinished code should ever reach `main`.


---

## 12. Recent Updates, Environment Matrix & DevOps Guide

> Everything above is preserved as-is. This section summarizes the latest additions for developers and DevOps.

### New Files & Dependencies Added
- **Dependencies:** `bcryptjs` (cost-12 temp password hashing), `nodemailer` (SMTP welcome emails), `@google/genai` (optional Gemini AI Assistant).
- **`scripts/check-env.mjs`** (`npm run check:env`) — Pre-build/pre-deploy validator for URLs, DB vars, SMTP completeness, and HTTPS/localhost rules (never prints secrets).
- **`scripts/upload-rag-doc.mjs`** — Optional Gemini File Search RAG uploader.
- **`src/app/apple-icon.tsx`** — Dynamic Apple touch icon.
- **`src/app/api/users/route.ts`** — Direct transactional user creation endpoint (optional `INTERNAL_API_KEY` header `x-api-key`).
- **`src/app/api/assistant/route.ts`** — Gemini AI Assistant endpoint (returns `503` while `AI_ASSISTANT_ENABLED = false`).
- **`src/components/HeroVideoSection.tsx`** — Manual-only hero text slider (Previous/Next arrows & dots; no auto-advance) paired with `FilmPlayer`.
- **`src/components/FaqSection.tsx`** & **`src/components/AiAssistantWidget.tsx`** — Bilingual FAQ accordion and floating assistant button/widget controlled by `AI_ASSISTANT_ENABLED` in `src/data/faqs.ts` (currently `false`: buttons visible, dimmed, `disabled`, unclickable).
- **`src/data/faqs.ts`** — Bilingual page FAQs + single `AI_ASSISTANT_ENABLED` toggle.
- **`src/lib/env.ts`** — Centralized `APP_ENV` (`local` | `development` | `production`), runtime `SITE_URL` / `MEMBERS_PORTAL_LOGIN_URL` resolver, SMTP validator, and automatic `[LOCAL]` / `[DEV]` email subject prefixes.
- **`src/lib/email.ts`** — Bilingual (EN/AR) HTML-escaped Nodemailer welcome email carrying the temporary portal password (never logged or returned in API JSON).
- **`src/lib/createUser.ts`** — Transactional account provisioning aligned to the backend's snake_case `cta_*` columns (`users` with `must_change_password = 1`, `organizations` for firm/client, `user_roles`, `cta_candidates` / `cta_consulting_firms` / `cta_client_leads`, `user_selected_roles` matching `code` or `name`, and `cta_account_profiles`).
- **`src/lib/security.ts`** — Rate limiting, same-origin CSRF check, payload size guard, safe URL scheme check, and honeypot/timing bot protection.

### Shared Database Ownership (Updated Note)
- `db/schema.sql` has been removed from this repository. All schema definitions and incremental SQL migrations (`CREATE TABLE IF NOT EXISTS`, `ALTER TABLE`) now live exclusively in the **Members Portal backend repository** (`optimiq_ctq_backend`, `db/migrations/`).
- `src/lib/db.ts` no longer executes `CREATE DATABASE` / `CREATE TABLE` DDL at runtime; `GET /api/health` calls `checkConnection()` (`SELECT 1`).
- Raw intake forms write to `client_inquiries`, `consultant_applications`, `firm_partnerships`, and `contact_messages` (migration `017` in the backend repo). All except `contact` also provision a portal login (`must_change_password = 1`) and send the welcome email via SMTP (`POST /api/submissions` returns `emailSent: true | false`).

### Environment Configuration Matrix (Local / Dev / Production)

`.env.local` is gitignored and applies **only locally**. For **Dev/Staging** and **Production**, configure these variables directly in your hosting platform's environment settings (e.g., Azure App Service → Environment variables).

| Variable | Scope | Local | Development / Staging | Production |
|---|---|---|---|---|
| `APP_ENV` | Runtime | `local` | `development` | `production` |
| `NEXT_PUBLIC_SITE_URL` | **Build-time** | `http://localhost:3000` | `https://<dev-web-domain>` | `https://optimiqconsultus.com` |
| `SITE_URL` | Runtime | `http://localhost:3000` | `https://<dev-web-domain>` | `https://optimiqconsultus.com` |
| `NEXT_PUBLIC_MEMBERS_LOGIN_URL` | **Build-time** | `http://localhost:3001/login` | `https://<dev-portal-domain>/login` | `https://<prod-portal-domain>/login` |
| `MEMBERS_PORTAL_LOGIN_URL` | Runtime (emails/APIs) | `http://localhost:3001/login` | `https://<dev-portal-domain>/login` | `https://<prod-portal-domain>/login` |
| `MYSQL_HOST` / `PORT` / `USER` / `PASSWORD` / `DATABASE` *(or `DATABASE_URL`)* | Runtime | `127.0.0.1:3306` / `optimiq_consultus` | Shared dev DB | Shared prod DB (**never `u177010155_optimiq_sitedb`**) |
| `SMTP_HOST` / `PORT` / `USER` / `PASSWORD` / `FROM` / `SECURE` | Runtime | `465` + `true` (SSL) or `587` + `false` (STARTTLS) | Same 6-key contract | Same 6-key contract |
| `INTERNAL_API_KEY` *(optional)* | Runtime | Optional | Set if exposing `/api/users` | Set if exposing `/api/users` |
| `GEMINI_API_KEY` *(optional)* | Runtime | Only if `AI_ASSISTANT_ENABLED = true` | Optional | Optional |

### DevOps Deployment Checklist
1. **Rebuild & redeploy** whenever `NEXT_PUBLIC_SITE_URL` or `NEXT_PUBLIC_MEMBERS_LOGIN_URL` changes (`NEXT_PUBLIC_*` is baked during `next build`). `SITE_URL` and `MEMBERS_PORTAL_LOGIN_URL` update at runtime for emails and APIs.
2. When `APP_ENV=local` or `development`, welcome email subjects are prefixed with `[LOCAL]` / `[DEV]`. When `APP_ENV=production`, `src/lib/env.ts` blocks `http://` and `localhost` portal URLs.
3. Ensure the `SMTP_FROM` domain matches your authenticated SMTP mailbox domain.
4. Run before deploying:
   ```bash
   npm run check:env
   npm run typecheck
   npm run lint
   npm run build
   ```
5. Smoke-check `GET https://<domain>/api/health` → `200 {"status":"ok","database":"connected"}`.

---

## 13. Brand Pronunciation Guide (Voice, TTS & AI Assistant)

- **Standard Pronunciation:** **`"OP-tuh-meek"`** (`/ˈɒptɪmiːk/`) — rhymes with `"optique"` or `"technique"`.
- **Syllable Stress:** Primary emphasis on **OP**, soft and quick **tuh**, crisp clear **meek**.
- **Do NOT spell out `"I-Q"`:** Never pronounce as `"Op-tim-eye-cue"` or separate into letters.
- **Hidden English TTS Script:** `src/app/api/assistant/tts/route.ts` and the browser fallback in `src/components/proto/useAssistantVoice.ts` rewrite `OptimIQ` → `Optimeek` **only** inside the hidden speech payload while keeping all visible UI text as `OptimIQ`.
- **Arabic Voiceover / TTS Script:**

| Format | Arabic Text | Notes |
|---|---|---|
| Standard Arabic Script | أوبتيميك | General written text and UI |
| With Diacritics (TTS / VO) | أُوبْتِيمِيك | Forces accurate *-meek* ending in voice bots |
| Syllable Breakdown | أُوبْ - تِي - مِيك | *OP* (stressed) – *ti* (soft) – *meek* (crisp) |
| Avoid | أوبتيم آي كيو | Never separate as *Optim I-Q* |

- **System Prompt & RAG Docs:** Pronunciation rules are enforced in `src/app/api/assistant/route.ts` and documented in `docs/rag/optimiq-kb-en.md` and `docs/rag/optimiq-kb-ar.md` (re-upload to the Gemini File Search store via `scripts/upload-rag-doc.mjs` when refreshing RAG docs).
