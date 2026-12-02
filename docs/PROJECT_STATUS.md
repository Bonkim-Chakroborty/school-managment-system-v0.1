# Project Status

## Current Batch
Batch 02 — Authentication, Sessions & RBAC

## Status
COMPLETE (Auth.js v5 JWT sessions, Argon2id verification, Edge middleware route protection, bilingual login, logout, and RBAC permission utilities verified)

## Completed in This Batch
- Installed `next-auth@beta`, `@auth/prisma-adapter`, and `bcryptjs` fallback support
- Configured Auth.js v5 (`src/lib/auth/auth.config.ts` and `src/lib/auth/auth.ts`) using `Credentials` provider, JWT session strategy, and `roleId` / `roleName` session & token enrichment
- Implemented `verifyPassword` and `hashPassword` in `src/lib/auth/password.ts` using Argon2id primary verification with bcryptjs fallback
- Implemented Edge route protection middleware (`src/middleware.ts`) protecting `/dashboard`, `/teacher`, `/student`, and `/parent` routes and redirecting authenticated users away from `/login`
- Built bilingual (`en` / `bn`) `/login` page (`src/app/(auth)/login/page.tsx` & `src/components/auth/login-form.tsx`) using shadcn/ui `Form`, `Input`, `Button`, React Hook Form, and Zod validation
- Wrapped the root app in `AuthProvider` (`SessionProvider` + permissions context) inside `src/app/layout.tsx`
- Updated `Header`, `Sidebar`, `DashboardOverview`, and `ModulePlaceholder` to display authenticated user identity/role and wire Logout via NextAuth `signOut()`
- Created server-side RBAC helpers (`getUserPermissions`, `hasPermission`, `requirePermission`) in `src/lib/auth/permissions.ts` and client-side UI helper `PermissionGate` in `src/components/shared/permission-gate.tsx`

## Next Batch
Batch 03 — User Management, Roles & School Settings

## Known Issues
- Local `.env` retains the Docker PostgreSQL placeholder; ensure `DATABASE_URL` points to your running PostgreSQL or Neon instance when testing login against the seeded `admin@school.local` user.

## CONTINUE FROM HERE
To resume development:
1. Ensure PostgreSQL / Neon `DATABASE_URL` is configured
2. `npm run dev`
3. Sign in at `/login` with the seeded Super Admin account

Next step: implement Batch 03 (Users, Roles & Permissions, School Settings, Audit Logs).
