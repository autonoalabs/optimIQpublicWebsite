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
| Auth Hashing | **bcryptjs** | `^3.0.3` (cost 12 for portal account provisioning) |
| Email | **Nodemailer** | SMTP welcome emails with temporary portal password |
| AI Assistant | **Google GenAI SDK** (`@google/genai`) | Optional, gated by `AI_ASSISTANT_ENABLED` |
| Database | **MySQL** (`mysql2/promise`) | `^3.11.5` (MySQL 8.0+ compatible; schema owned by backend repo) |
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
├── README.md                         # Project documentation, DevOps guide & Git branching strategy
│
├── scripts/
│   ├── check-env.mjs                 # Pre-build/pre-deploy environment validator (no secrets printed)
│   └── upload-rag-doc.mjs            # Optional Gemini File Search RAG uploader
│
└── src/
    ├── app/                          # Next.js App Router (routes, metadata, SEO, APIs)
    │   ├── globals.css               # Tailwind layers, brand CSS variables, sliders, marquee
    │   ├── layout.tsx                # Root SSR layout, fonts, global JSON-LD, Header/Footer, AI widget
    │   ├── loading.tsx               # App Router route-transition loading spinner
    │   ├── page.tsx                  # `/` Home route + metadata
    │   ├── apple-icon.tsx            # Dynamic Apple touch icon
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
    │       ├── assistant/route.ts    # `POST /api/assistant` — Gemini assistant (gated by `AI_ASSISTANT_ENABLED`)
    │       ├── health/route.ts       # `GET /api/health` — MySQL connectivity check (`SELECT 1`, no DDL)
    │       ├── submissions/route.ts  # `POST /api/submissions` — intake persistence + account creation + email
    │       └── users/route.ts        # `POST /api/users` — direct transactional user creation API
    │
    ├── components/                   # Reusable UI & page client components
    │   ├── AboutClient.tsx           # About page UI + visiting card replica
    │   ├── AiAssistantWidget.tsx     # Floating AI assistant widget (disabled when `AI_ASSISTANT_ENABLED = false`)
    │   ├── BrandMark.tsx             # `NineArcRiseMark` & `NineDotsTrail` brand SVGs
    │   ├── Calculators.tsx           # `ClientCalculator`, `ConsultantCalculator`, `FirmCalculator`
    │   ├── CalculatorsHubClient.tsx  # Tabbed calculator hub (`/calculators`)
    │   ├── CertifiedClient.tsx       # OptimIQ Certified page UI + seal + 4 tiers
    │   ├── ClientsClient.tsx         # For Clients page UI + calculator + inquiry form + FAQ
    │   ├── ConceptModal.tsx          # Bilingual Executive Concept Notes & Guides modal
    │   ├── ConsultantsClient.tsx     # For Consultants page UI + calculator + application form
    │   ├── ContactClient.tsx         # Contact page UI + direct lines + contact form
    │   ├── FaqSection.tsx            # Bilingual FAQ accordion + AI assistant CTA
    │   ├── FilmPlayer.tsx            # Interactive 16:9 storyboard / YouTube video player
    │   ├── FirmsClient.tsx           # For Consulting Firms page UI + calculator + registration form
    │   ├── HeroVideoSection.tsx      # Hero manual-only text slider + static video player
    │   ├── HomeClient.tsx            # Home page UI (HeroVideoSection, domains ticker, Selection Gap)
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
    │   ├── faqs.ts                   # Bilingual page FAQs + `AI_ASSISTANT_ENABLED` toggle
    │   └── films.ts                  # Bilingual storyboard scenes for Films 1 through 5
    │
    └── lib/
        ├── createUser.ts             # Transactional portal user creation (aligned to backend `cta_*` schema)
        ├── db.ts                     # Pooled `mysql2/promise` client & `checkConnection()` (no DDL)
        ├── email.ts                  # Bilingual Nodemailer welcome email with temporary password
        ├── env.ts                    # Centralized `APP_ENV`, runtime URL, and SMTP config resolver
        ├── security.ts               # Rate limiting, same-origin check, honeypot/timing, URL validation
        └── seo.ts                    # `buildPageMetadata()`, `SITE_URL`, `MEMBERS_PORTAL_LOGIN_URL`
```

> **Note:** Database schema definitions and incremental SQL migrations live in the **Members Portal backend repository** (`optimiq_ctq_backend`, `db/migrations/`). This website connects to the same shared MySQL database and runs no DDL statements at runtime.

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
- **`src/lib/env.ts`**: Centralized environment resolver (`APP_ENV` = `local` | `development` | `production`), runtime `SITE_URL` / `MEMBERS_PORTAL_LOGIN_URL` getters, SMTP validator, and automatic `[LOCAL]` / `[DEV]` email subject prefixes. Blocks `http://` and `localhost` URLs when `APP_ENV=production`.
- **`src/lib/seo.ts`**: Exports `SITE_URL`, `SITE_NAME`, `MEMBERS_PORTAL_LOGIN_URL`, and `buildPageMetadata()` (canonical URLs, `en`/`ar`/`x-default` `hreflang`, Googlebot preview directives, OpenGraph, Twitter cards).
- **`src/lib/db.ts`**: Singleton `mysql2/promise` connection pool (`DATABASE_URL` or `MYSQL_*`), `checkConnection()` (`SELECT 1`), and `insertRow()`. Performs **no** `CREATE DATABASE` / `CREATE TABLE` DDL; all schema migrations live in the backend repo.
- **`src/lib/createUser.ts`**: Transactional portal account creation (`users` with `must_change_password = 1` + bcrypt cost-12 hash of a 14-char temp password, `organizations` for firm/client, `user_roles`, snake_case `cta_*` profile row, `user_selected_roles` matching `code` or `name`, and `cta_account_profiles`).
- **`src/lib/email.ts`**: Sends bilingual (EN/AR) HTML-escaped welcome emails with the temporary password via Nodemailer. Never logs or returns plaintext passwords.
- **`src/lib/security.ts`**: In-memory per-IP rate limiting, same-origin CSRF check, payload size guard, safe URL scheme validation, and honeypot/timing bot protection.

### `src/data/`
- **`src/data/calculators.ts`**: Contains `CALC_MODEL` constants and pure calculation functions (`calcClients`, `calcExperts`, `calcFirms`), currency formatting (`fmtCurrency`, `formatRange`), and Arabic tier labels (`LEVEL_AR`).
- **`src/data/faqs.ts`**: Typed bilingual (`en` / `ar`) page FAQs plus the single **`AI_ASSISTANT_ENABLED`** feature toggle (`false` disables the floating widget, FAQ CTA button, and `/api/assistant` with `503`).
- **`src/data/films.ts`**: Typed bilingual (`en` / `ar`) scene definitions (`time`, `ost`, `vis`, `vo`) for Films `1`–`5`.

### `src/components/`
- **`HeroVideoSection.tsx`**: Manual-only hero text slider (Previous/Next arrows and indicator dots; no auto-advance) paired with `FilmPlayer`.
- **`AiAssistantWidget.tsx` & `FaqSection.tsx`**: Bilingual FAQ accordion and AI assistant button/widget controlled by `AI_ASSISTANT_ENABLED` in `src/data/faqs.ts`.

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

### Schema Ownership (Single Source of Truth)
This repository **does not own or auto-create database tables**. All schema definitions and incremental migrations (`CREATE TABLE IF NOT EXISTS`, `ALTER TABLE`) are owned by the **Members Portal backend repository** (`optimiq_ctq_backend`, `db/migrations/`).

Database: `optimiq_consultus` (`utf8mb4_unicode_ci`). Run migrations from the backend repo with `npm run db:migrate` before deploying schema changes.

| Intake Table (Migration `017`) | Source Route | Purpose |
|---|---|---|
| `client_inquiries` | `/for-clients` | Raw client inquiry + calculator estimates + language |
| `consultant_applications` | `/for-consultants` | Raw consultant application + calculator estimates + language |
| `firm_partnerships` | `/for-consulting-firms` | Raw firm partnership request + calculator estimates + language |
| `contact_messages` | `/contact` | General inquiries (does **not** create a portal login) |

For `/for-clients`, `/for-consultants`, and `/for-consulting-firms`, `createUser.ts` also provisions the user's login in the shared portal tables (`users` with `must_change_password = 1`, `organizations` for firm/client, `user_roles`, snake_case `cta_client_leads` / `cta_candidates` / `cta_consulting_firms`, `user_selected_roles` for consultants, and `cta_account_profiles`). On first login to the Members Portal, the user is forced to replace their temporary password.

### API Endpoints
- **`GET /api/health`** (`src/app/api/health/route.ts`) — Runs `SELECT 1` via `checkConnection()` (no DDL). Returns `200 {"status":"ok","database":"connected"}` or `503 {"status":"degraded","database":"disconnected"}`.
- **`POST /api/submissions`** (`src/app/api/submissions/route.ts`) — Zod-validated discriminated union (`kind: 'client' | 'consultant' | 'firm' | 'contact'`).
  - Creates the portal account (except `contact`), inserts into the intake table, sends the welcome email with the temporary password via SMTP, and returns `201 {"ok":true,"id":<id>,"kind":"...","emailSent":true|false}` (plus `userId`, `publicId`, `profileId` for account kinds).
  - Never returns or logs the plaintext temporary password. Returns `409` on duplicate email, `400` on validation/bot check failure, `403` on cross-origin POST, `429` on rate limit.
- **`POST /api/users`** (`src/app/api/users/route.ts`) — Direct transactional user creation endpoint (optional `INTERNAL_API_KEY` header `x-api-key`).
- **`POST /api/assistant`** (`src/app/api/assistant/route.ts`) — Gemini AI Assistant endpoint (returns `503` while `AI_ASSISTANT_ENABLED = false`).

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

## 10. Local Setup, Environment Matrix & DevOps Guide

### 1. Prerequisites
- **Node.js 20.x** (`node -v`)
- **MySQL 8.0+** migrated with the Members Portal backend repo (`npm run db:migrate`)

### 2. Environment Configuration (Local / Dev / Production)

`.env.local` is gitignored and applies **only locally**. For **Dev/Staging** and **Production**, configure the same variables directly in your hosting platform's environment settings (e.g., Azure App Service → Environment variables).

```bash
cp .env.example .env.local
```

| Variable | Scope | Local | Development / Staging | Production |
|---|---|---|---|---|
| `APP_ENV` | Runtime | `local` | `development` | `production` |
| `NEXT_PUBLIC_SITE_URL` | **Build-time** | `http://localhost:3000` | `https://<dev-web-domain>` | `https://optimiqconsultus.com` |
| `SITE_URL` | Runtime | `http://localhost:3000` | `https://<dev-web-domain>` | `https://optimiqconsultus.com` |
| `NEXT_PUBLIC_MEMBERS_LOGIN_URL` | **Build-time** | `http://localhost:3001/login` | `https://<dev-portal-domain>/login` | `https://<prod-portal-domain>/login` |
| `MEMBERS_PORTAL_LOGIN_URL` | Runtime (emails/APIs) | `http://localhost:3001/login` | `https://<dev-portal-domain>/login` | `https://<prod-portal-domain>/login` |
| `MYSQL_HOST` / `PORT` / `USER` / `PASSWORD` / `DATABASE` *(or `DATABASE_URL`)* | Runtime | `127.0.0.1:3306` / `optimiq_consultus` | Shared dev DB | Shared prod DB (**never `u177010155_optimiq_sitedb`**) |
| `SMTP_HOST` / `PORT` / `USER` / `PASSWORD` / `FROM` / `SECURE` | Runtime | Hostinger/SMTP (`465` + `true`, or `587` + `false`) | Same 6-key contract | Same 6-key contract |
| `INTERNAL_API_KEY` *(optional)* | Runtime | Optional | Set if exposing `/api/users` | Set if exposing `/api/users` |
| `GEMINI_API_KEY` *(optional)* | Runtime | Only if `AI_ASSISTANT_ENABLED = true` | Optional | Optional |

**Important DevOps rules:**
- **Rebuild & redeploy** whenever `NEXT_PUBLIC_SITE_URL` or `NEXT_PUBLIC_MEMBERS_LOGIN_URL` changes (Next.js bakes `NEXT_PUBLIC_*` at build time). `SITE_URL` and `MEMBERS_PORTAL_LOGIN_URL` take effect immediately at runtime for emails and APIs.
- **Email safety:** When `APP_ENV=local` or `development`, welcome email subjects are prefixed with `[LOCAL]` or `[DEV]`. When `APP_ENV=production`, `src/lib/env.ts` blocks `http://` and `localhost` portal URLs.
- **Sender match:** `SMTP_FROM` domain must match your authenticated SMTP mailbox domain.
- **Never commit `.env.local`** or log/expose secrets.

### 3. Install, Validate & Run
```bash
npm install
npm run check:env   # Validates URLs, DB vars, SMTP completeness & HTTPS/localhost rules
npm run dev         # Clears stale .next cache via predev, then starts dev server
```
For production / CI:
```bash
npm run check:env
npm run typecheck
npm run lint
npm run build
npm run start       # Serves production build
```
Verify after deployment: `GET https://<domain>/api/health` → `200 {"status":"ok","database":"connected"}`.

### 4. Available Scripts
| Script | Purpose |
|---|---|
| `npm run predev` | Cross-platform cleanup of `.next` before `next dev` (prevents stale manifest errors) |
| `npm run dev` | Starts Next.js development server |
| `npm run build` | Builds optimized production output |
| `npm run start` | Starts Next.js production server |
| `npm run lint` | Runs ESLint (`next/core-web-vitals`) |
| `npm run typecheck` | Runs `tsc --noEmit` |
| `npm run check:env` | Validates environment configuration safely (never prints secret values) |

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
