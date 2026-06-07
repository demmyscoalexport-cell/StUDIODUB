# Studiodub

<<<<<<< HEAD
**Globalise Your Voice** — Enterprise AI video translation, localisation, and content repurposing.

## Design Preview

Browse the full interactive design system and all screens:
=======
**Globalise Your Voice** — Enterprise AI video translation, localisation, and content repurposing platform.

[![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)]()
[![TypeScript](https://img.shields.io/badge/typescript-5.8-blue)]()

## Architecture

```
studiodub/
├── apps/
│   ├── web/          # Next.js 15 — marketing, auth, dashboard, API routes
│   └── worker/       # BullMQ worker — translation pipeline processor
├── packages/
│   ├── database/     # Prisma schema + PostgreSQL client
│   └── shared/       # Types, validators (Zod), constants
├── design-preview/   # Interactive design system browser preview
└── docker-compose.yml
```

### Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React 19, Tailwind CSS 4 |
| Auth | Better Auth (email/password + Google OAuth) |
| Database | PostgreSQL 16, Prisma ORM |
| Queue | Redis 7, BullMQ |
| Validation | Zod |
| Monorepo | npm workspaces, Turborepo |

## Quick Start

### Prerequisites

- Node.js 20+
- Docker (for PostgreSQL + Redis)

### 1. Install dependencies

```bash
npm install
```

### 2. Start infrastructure

```bash
cp .env.example .env
npm run docker:up
```

### 3. Initialise database

```bash
npm run db:push
npm run db:seed
```

### 4. Run development

```bash
# Terminal 1 — Web app (http://localhost:3000)
npm run dev --workspace=@studiodub/web

# Terminal 2 — Background worker
npm run dev --workspace=@studiodub/worker
```

### Demo account (after seed)

- **Email:** alex@northlight.media
- Create via sign-up flow, or use seed data with manual auth setup

## Features

- **Authentication** — Sign up, sign in, session management
- **Onboarding** — Persona selection, source/target languages, workspace creation
- **Dashboard** — Job stats, usage meter, recent projects
- **Translation Jobs** — Multi-step creation wizard, 6-stage processing pipeline
- **Job Monitoring** — Real-time progress, status logs, output downloads
- **Clip Editor** — Edit metadata, format selection, export
- **Analytics** — Job breakdown, language performance
- **Team Management** — Members, roles, invites
- **Billing** — Plan comparison, usage, billing history
- **Settings** — Profile, notifications, API keys, white label, integrations
- **API** — RESTful endpoints for jobs, team, clips, organization

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/api/jobs` | List / create translation jobs |
| GET | `/api/jobs/[id]` | Job details |
| POST | `/api/jobs/[id]/cancel` | Cancel job |
| GET/POST | `/api/onboarding` | Onboarding steps |
| GET/POST | `/api/team` | Team members / invites |
| GET | `/api/analytics` | Analytics data |
| GET/PATCH | `/api/clips/[id]` | Clip management |
| GET/POST | `/api/api-keys` | API key management |
| GET/PATCH | `/api/organization` | Organization settings |

## Environment Variables

See [`.env.example`](.env.example) for all configuration options.

## Design Preview

Browse the full interactive design system:
>>>>>>> cursor/studiodub-enterprise-build-9014

```bash
cd design-preview && npm install && npm run dev
```

<<<<<<< HEAD
See [design-preview/README.md](design-preview/README.md) for details.

## Project Plan

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for the phased Figma/design delivery plan.
=======
## Production Build

```bash
npm run build
```

## License

Proprietary — Studiodub © 2026
>>>>>>> cursor/studiodub-enterprise-build-9014
