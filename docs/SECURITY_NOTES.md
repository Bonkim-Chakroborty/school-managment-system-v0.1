# Security Notes

## Password Hashing
- **Primary Algorithm:** `argon2id` via the `argon2` package using OWASP 2023 recommended baseline parameters:
  - `type`: `argon2id`
  - `memoryCost`: `19456` KiB (19 MiB)
  - `timeCost`: `2` iterations
  - `parallelism`: `1`
- **Fallback Algorithm:** `bcryptjs` with `12` salt rounds if `argon2` native bindings cannot load in a target environment or when verifying legacy `$2a$`/`$2b$`/`$2y$` hashes (`src/lib/auth/password.ts`).

## Secret Management
- **Secrets must never be committed.** `.env` and `.env.local` are excluded in `.gitignore`.
- Only `.env.example` with non-sensitive placeholders is committed to version control.
- `AUTH_SECRET` / `NEXTAUTH_SECRET` signs and encrypts Auth.js v5 JWT session tokens exclusively on the server and Edge middleware.
- The seeded development Super Admin password (`Admin@123456`) exists solely in `prisma/seed/admin.seed.ts` for local bootstrapping and must be changed immediately after first login.

## Authentication & Authorization Status
- **Auth.js v5 (`next-auth@beta`) is active (Batch 02).**
- Credentials login validates inputs via Zod, verifies `User.isActive` and `User.deletedAt === null`, checks password hashes via `verifyPassword` (`argon2.verify` primary, `bcryptjs.compare` fallback), and stores `id`, `email`, `name`, `roleId`, and `roleName` inside encrypted JWT session cookies (`httpOnly`).
- `src/middleware.ts` enforces authentication across `/dashboard/*`, `/teacher/*`, `/student/*`, and `/parent/*`, redirecting unauthenticated visitors to `/login` (with safe relative `callbackUrl` validation) and redirecting authenticated users away from `/login`.
- Server-side authorization checks must use `hasPermission(userId, permissionCode)` or `requirePermission(permissionCode)` from `src/lib/auth/permissions.ts` against `RolePermission`; client-side `<PermissionGate>` is strictly for UI visibility.
