# Studiodub — System Architecture

## Overview

Studiodub is a multi-tenant SaaS platform for AI-powered video translation. The system follows a classic **web + worker** architecture with shared packages for type safety across the stack.

```
┌─────────────┐     ┌─────────────┐     ┌──────────────┐
│   Browser   │────▶│  Next.js    │────▶│  PostgreSQL  │
│  (React 19) │◀────│  App Router │◀────│   (Prisma)   │
└─────────────┘     └──────┬──────┘     └──────────────┘
                           │
                           │ enqueue
                           ▼
                    ┌─────────────┐     ┌──────────────┐
                    │   Redis     │◀───▶│   Worker     │
                    │  (BullMQ)   │     │  (Pipeline)  │
                    └─────────────┘     └──────────────┘
```

## Multi-Tenancy Model

- **User** — individual account (auth identity)
- **Organization** — workspace with plan, minutes allowance, billing
- **OrganizationMember** — user ↔ org with role (Owner, Admin, Editor, Viewer)

All jobs, clips, API keys, and billing are scoped to an organization.

## Translation Pipeline

Jobs progress through six stages:

1. **EXTRACT** — Pull audio from source video
2. **TRANSCRIBE** — Speech-to-text on source language
3. **TRANSLATE** — Translate to all target languages
4. **SYNTHESISE** — Generate AI voiceover per language
5. **RENDER** — Combine audio + video + subtitles
6. **READY** — Outputs available for download

The worker (`apps/worker`) processes jobs from the `translation-jobs` BullMQ queue. Each stage updates `currentStage`, `progress`, and appends to `JobLog`.

## Data Model Highlights

| Entity | Purpose |
|--------|---------|
| `TranslationJob` | Core job with config, status, pipeline state |
| `JobOutput` | Per-language file outputs (MP4, SRT, VTT) |
| `JobLog` | Timestamped processing messages |
| `Clip` | Short-form clips generated from jobs |
| `ApiKey` | Hashed API keys with usage tracking |
| `BillingEvent` | Invoice history |
| `Notification` | In-app notifications |

## Auth Flow

1. Better Auth handles sign-up/sign-in via `/api/auth/[...all]`
2. New users complete onboarding → organization created
3. Middleware protects `/dashboard`, `/jobs`, `/team`, etc.
4. `requireOrganization()` redirects unonboarded users

## Package Boundaries

| Package | Responsibility |
|---------|---------------|
| `@studiodub/database` | Prisma client, schema, migrations |
| `@studiodub/shared` | Zod validators, constants, utilities |
| `@studiodub/web` | UI, API routes, auth, session |
| `@studiodub/worker` | Background job processing |

## Security

- API routes validate session + organization membership
- API keys stored as hashes (prefix visible for identification)
- Role-based access on team operations
- Zod validation on all mutation endpoints
- Minutes allowance checked before job creation

## Deployment Considerations

- **Web:** Vercel, Railway, or containerised Node
- **Worker:** Separate process/container (horizontally scalable)
- **PostgreSQL:** Managed (RDS, Supabase, Neon)
- **Redis:** Managed (Upstash, ElastiCache)
- **Storage:** S3/R2 for output files (CDN URLs in worker)

## Future Integrations

- Stripe webhooks for subscription management
- YouTube Data API for metadata fetching
- Actual AI services (Whisper, DeepL, ElevenLabs) replacing simulation
- WebSocket/SSE for real-time job progress
