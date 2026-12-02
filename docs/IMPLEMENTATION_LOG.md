# Implementation Log

## Batch 01 — Project Foundation & Complete Database Setup
- **Date:** 2026-12-01
- **Migration Name:** `init` (schema formatted and validated; client generated; local migration deferred where Docker/PostgreSQL is unavailable)

### Files Created / Modified
- **Root Config & Env:** `package.json`, `metadata.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`, `.eslintrc.json`, `tailwind.config.ts`, `components.json`, `docker-compose.yml`, `.env.example`, `.env`, `.gitignore`, `README.md`
- **Database & Seed:** `prisma/schema.prisma`, `prisma/seed/index.ts`, `prisma/seed/permissions.seed.ts`, `prisma/seed/roles.seed.ts`, `prisma/seed/grading.seed.ts`, `prisma/seed/settings.seed.ts`, `prisma/seed/admin.seed.ts`
- **Core Lib & Infra:** `src/env.ts`, `src/middleware.ts`, `src/types/index.ts`, `src/lib/db/prisma.ts`, `src/lib/db/transaction.ts`, `src/lib/errors/app-error.ts`, `src/lib/errors/error-handler.ts`, `src/lib/utils/cn.ts`, `src/lib/utils/format.ts`, `src/lib/utils/date.ts`, `src/lib/utils/id-generator.ts`, `src/lib/utils/string.ts`, `src/lib/constants/permissions.ts`, `src/lib/constants/roles.ts`, `src/lib/constants/app.constants.ts`
- **App & Layout UI:** `src/app/globals.css`, `src/app/layout.tsx`, `src/app/error.tsx`, `src/app/not-found.tsx`, `src/app/(public)/layout.tsx`, `src/app/(public)/page.tsx`, `src/app/(dashboard)/layout.tsx`, `src/app/(dashboard)/dashboard/page.tsx`, `src/components/providers/theme-provider.tsx`, `src/components/layout/sidebar.tsx`, `src/components/layout/header.tsx`, `src/components/layout/dashboard-layout.tsx`, `src/components/shared/page-header.tsx`, `src/components/shared/empty-state.tsx`, `src/components/shared/loading-skeleton.tsx`, `src/components/shared/confirm-dialog.tsx`, `src/components/shared/search-input.tsx`, `src/components/shared/pagination.tsx`, `src/components/ui/*`
- **Module Scaffolding:** 28 modules under `src/modules/` with `index.ts` and `.gitkeep` folders
- **Documentation:** `docs/PROJECT_STATUS.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE_SCHEMA.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/IMPLEMENTATION_LOG.md`, `docs/TESTING_STATUS.md`, `docs/SECURITY_NOTES.md`, `docs/ENVIRONMENT_SETUP.md`

### Key Commands Executed
- `npx prisma format` & `npx prisma validate`
- `npx prisma generate`
- `npx shadcn@latest add ... --yes`
- `npx tsc --noEmit`
- `npm run lint`
- `npm run build`

### Deviations from Plan
- Replaced the initial Vite React template files (`vite.config.ts`, `index.html`, `src/App.tsx`, `src/main.tsx`, `src/index.css`) with the requested Next.js 14 App Router configuration.
- In `prisma/schema.prisma`, added required Prisma virtual opposite-relation fields on `AcademicSession` (`promotionsFrom`, `promotionsTo`, `classSubjectTeachers`, `teacherSubjects`), `Subject` (`examRoutines`, `classSubjectTeachers` optional relation), and explicit named `@relation("FromSession")` / `@relation("ToSession")` on `PromotionBatch` so `prisma validate` succeeds with zero relation ambiguities.
- Docker and PostgreSQL are not installed inside the cloud sandbox, so `docker compose up -d`, `npx prisma migrate dev --name init`, and `npx prisma db seed` are documented for local execution.

## Batch 01.1 — Bilingual Language Switcher (EN / BN) & Custom Fonts
- **Date:** 2026-12-01

### Files Created / Modified
- **i18n & Provider:** `src/lib/i18n/dictionaries.ts`, `src/components/providers/language-provider.tsx`
- **Typography & Layout:** `src/app/layout.tsx` (replaced `Inter` & `Noto_Sans_Bengali` with `Plus_Jakarta_Sans` & `Hind_Siliguri`, wrapped `ThemeProvider` in `LanguageProvider`), `tailwind.config.ts`, `src/components/layout/dashboard-layout.tsx` (dynamic `font-bangla` / `font-sans` switching)
- **UI Extensions:** `src/components/layout/sidebar.tsx` (`Globe` language toggle `EN` / `বাং` in footer next to theme toggle + translated sections/items), `src/components/layout/header.tsx` (translated breadcrumbs, theme items, account dropdown, and language menu), `src/components/dashboard/dashboard-overview.tsx` + `src/app/(dashboard)/dashboard/page.tsx`

## Batch 01.2 — Full Dashboard & Inner Page Translations
- **Date:** 2026-12-01

### Files Created / Modified
- **Dictionaries:** Extended `src/lib/i18n/dictionaries.ts` with `MODULE_KEYS`, `isModulePageKey()`, and `pages` translations (`dashboard`, `landing`, `notFound`, `error`, and all 29 module placeholder keys) in both `en` and `bn`.
- **Localized Page Components:** Created `src/components/dashboard/module-placeholder.tsx`, `src/components/public/landing-content.tsx`, `src/components/shared/not-found-content.tsx`.
- **Pages & Boundaries:** Updated `src/app/(dashboard)/dashboard/[...slug]/page.tsx`, `src/app/(public)/page.tsx`, `src/app/not-found.tsx`, `src/app/error.tsx`, and `src/components/dashboard/dashboard-overview.tsx` to render dynamic `en` / `bn` translations and typography.

## Batch 02 — Authentication, Sessions & RBAC
- **Date:** 2026-12-01

### Files Created / Modified
- **Auth & Password Verification:** `src/types/next-auth.d.ts`, `src/lib/auth/password.ts` (Argon2id verification with bcryptjs fallback), `src/lib/auth/auth.config.ts` (Edge-safe JWT config & role callbacks), `src/lib/auth/auth.ts` (CredentialsProvider with Prisma `User` + `Role` lookup and active-account verification), `src/app/api/auth/[...nextauth]/route.ts` (`runtime = "nodejs"`).
- **RBAC Utilities:** `src/lib/auth/permissions.ts` (`getUserPermissions`, `hasPermission`, `requirePermission` querying `RolePermission`), `src/app/api/auth/permissions/route.ts`, `src/components/providers/auth-provider.tsx` (`SessionProvider` + permissions context), `src/components/shared/permission-gate.tsx`.
- **Middleware & UI:** `src/middleware.ts` (protects `/dashboard`, `/teacher`, `/student`, `/parent` and redirects authenticated users from `/login` to `/dashboard`), `src/components/auth/login-form.tsx`, `src/app/(auth)/login/page.tsx` (shadcn `Form`, React Hook Form + Zod, EN/BN bilingual toggle), `src/app/layout.tsx`, `src/components/layout/header.tsx`, `src/components/layout/sidebar.tsx`, `src/components/dashboard/dashboard-overview.tsx`, `src/components/dashboard/module-placeholder.tsx`, `src/lib/i18n/dictionaries.ts`.

