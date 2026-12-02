# School Management System

A production-oriented School Management System built with **Next.js 14 (App Router)**, **TypeScript (strict mode)**, **Tailwind CSS 3**, **shadcn/ui**, **Prisma ORM**, and **PostgreSQL 16**.

## Tech Stack
- **Framework:** Next.js 14 (App Router, `src/` directory)
- **Language:** TypeScript (strict, `noUncheckedIndexedAccess`, `noImplicitAny`)
- **UI & Styling:** Tailwind CSS 3.x, shadcn/ui, Lucide Icons, Sonner, next-themes
- **Database & ORM:** PostgreSQL 16 + Prisma ORM (`prisma/schema.prisma`)
- **Validation & Forms:** Zod, React Hook Form, TanStack Table v8, Recharts

## Quick Start

```bash
# 1. Start local PostgreSQL 16
docker compose up -d

# 2. Install dependencies
npm install

# 3. Generate Prisma client, apply initial migration, and seed data
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed

# 4. Start development server on http://localhost:3000
npm run dev
```

## Default Development Credentials
- **Email:** `admin@school.local`
- **Password:** `Admin@123456` *(change immediately after first login)*

## Documentation
- [Project Status](docs/PROJECT_STATUS.md)
- [Architecture Overview](docs/ARCHITECTURE.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [Development Roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Environment Setup](docs/ENVIRONMENT_SETUP.md)
- [Security Notes](docs/SECURITY_NOTES.md)
- [Testing Status](docs/TESTING_STATUS.md)
- [Implementation Log](docs/IMPLEMENTATION_LOG.md)
