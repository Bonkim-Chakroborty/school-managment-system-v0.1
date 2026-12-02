# Architecture Overview

## Layered Architecture

The School Management System follows a clean, five-layer architecture inside a modular Next.js 14 App Router monolith:

1. **UI Layer (`src/components/`, `src/app/**/page.tsx`)**
   - Server Components for initial page data loading and layout composition.
   - Client Components (`"use client"`) strictly for interactive controls, forms, tables, and theme/navigation state.
   - Shared UI primitives under `src/components/ui/` (shadcn/ui) and domain-agnostic wrappers under `src/components/shared/`.

2. **Application Layer (`src/app/`, `src/modules/*/actions/`)**
   - Route groups organize public pages `(public)`, authentication `(auth)`, and authenticated staff/student/parent views `(dashboard)`.
   - Next.js Server Actions (`actions/`) and API Route Handlers (`src/app/api/`) serve as thin transport boundaries that validate input with Zod, enforce authorization (Batch 02+), and delegate to module services.

3. **Service Layer (`src/modules/*/services/`)**
   - Encapsulates all domain rules, multi-step workflows, and database transactions (`runInTransaction`).
   - Services never depend on HTTP request/response objects so they remain testable and reusable across Server Actions, API routes, and background scripts.

4. **Data Access Layer (`prisma/schema.prisma`, `src/lib/db/`)**
   - Single Prisma ORM schema and singleton client (`src/lib/db/prisma.ts`).
   - Explicit transaction boundary helper (`runInTransaction`) with configurable isolation level and timeout.

5. **Infrastructure Layer (`src/lib/`, `src/env.ts`)**
   - Typed environment validation (`src/env.ts`), error hierarchy (`src/lib/errors/`), storage drivers (`local` in dev, S3-compatible in production), notification channels, PDF/Excel helpers, and audit logging.

## Module-per-Feature Pattern

Each domain area lives under `src/modules/[module]/` with consistent subdirectories:

- `components/` — feature-specific UI components
- `services/` — business logic and Prisma queries
- `actions/` — Next.js Server Actions
- `validations/` — Zod schemas
- `types/` — module TypeScript types
- `utils/` — pure domain helpers
- `constants/` — module-level constants
- `index.ts` — public barrel exports for cross-module consumption

## Server-First Strategy

- Data fetching defaults to React Server Components on the server.
- Mutations use Server Actions with Zod validation and structured `ActionResult<T>` responses.
- Sensitive credentials, database access, and password hashing stay strictly on the server.

## Naming Conventions

- **Files & Folders**: `kebab-case.ts` / `kebab-case.tsx` (e.g., `app-error.ts`, `page-header.tsx`).
- **Components & Types**: `PascalCase` (e.g., `DashboardLayout`, `AppError`, `ActionResult`).
- **Functions & Variables**: `camelCase` (e.g., `formatCurrency`, `runInTransaction`).
- **Constants & Enums**: `SCREAMING_SNAKE_CASE` for constant records and Prisma enums.
- **Database Models**: `PascalCase` singular nouns (`Student`, `AcademicSession`, `FeePayment`).

## Error and Validation Strategy

- All external inputs (forms, Server Actions, API payloads, environment variables) are validated via Zod schemas.
- Domain errors throw subclasses of `AppError` (`NotFoundError`, `UnauthorizedError`, `ForbiddenError`, `ValidationError`, `ConflictError`) with explicit HTTP status codes and machine-readable error codes.
- `serializeError()` converts `AppError`, `ZodError`, and Prisma `PrismaClientKnownRequestError` (`P2002`, `P2025`) into safe, uniform client payloads without leaking internal stack traces.
