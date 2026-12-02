# Environment Setup

## Prerequisites
- **Node.js:** v20+ (v22 recommended)
- **npm:** v10+
- **Docker & Docker Compose:** Required for running the local PostgreSQL 16 database

## 1. Start the Local Development Database
```bash
docker compose up -d
```
Verify PostgreSQL is healthy:
```bash
docker compose ps
```
> `docker compose up -d` starts the dev database (`school_mgmt`) on port `5432` with user `sms_user`.

## 2. Configure Environment Variables
Copy `.env.example` to `.env` (already pre-configured for `docker-compose.yml`):
```bash
cp .env.example .env
```

## 3. Install Dependencies, Migrate, and Seed
```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```
Re-run `npx prisma db seed` to verify idempotency (existing records are skipped/updated cleanly without duplicates).

## 4. Run the Development Server
```bash
npm run dev
```
Open `http://localhost:3000` for the landing page and `http://localhost:3000/dashboard` for the admin shell.

## Default Super Admin Credentials (Development Only)
- **Email:** `admin@school.local`
- **Password:** `Admin@123456`
- **Warning:** **CHANGE-ME** — Change this password immediately after first login in any shared or production environment.

## Resetting the Local Development Database (Manual)
Never run destructive reset commands automatically in shared environments. To manually reset your local Docker database:
1. Stop containers and remove the local volume: `docker compose down -v`
2. Restart PostgreSQL: `docker compose up -d`
3. Re-apply migrations and seed: `npx prisma migrate dev && npx prisma db seed`
