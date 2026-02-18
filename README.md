# FitBuddy

Production-ready MVP for discovering workout partners, joining nearby activities, and chatting in real-time.

## Stack
- Next.js 14 App Router + TypeScript + Tailwind + Framer Motion
- Prisma + PostgreSQL
- Redis caching/presence
- Socket.io realtime service
- NextAuth (Google + Email, Apple-ready extension)

## Folder Structure

```txt
app/
  (marketing)/page.tsx
  (app)/dashboard/page.tsx
  (app)/discover/page.tsx
  (app)/activities/page.tsx
  (app)/chat/page.tsx
  api/
    auth/[...nextauth]/route.ts
    matching/route.ts
    activities/route.ts
    discovery/route.ts
    messages/route.ts
    notifications/route.ts
    ai-plan/route.ts
    socket/route.ts
  admin/page.tsx
components/ui/
lib/
prisma/
realtime/
```

## Setup (Step-by-step)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment config:
   ```bash
   cp .env.example .env
   ```
3. Start infrastructure (Postgres + Redis):
   ```bash
   docker compose up -d db redis
   ```
4. Generate Prisma client and migrate:
   ```bash
   npm run prisma:generate
   npx prisma migrate dev --name init
   ```
5. Seed sample data:
   ```bash
   npm run prisma:seed
   ```
6. Run Next.js app:
   ```bash
   npm run dev
   ```
7. Run realtime socket service:
   ```bash
   npx tsx realtime/server.ts
   ```

## API Endpoints
- `POST /api/matching` → returns compatibility score 0-100
- `GET|POST /api/activities` → list/create activities
- `GET /api/discovery` → map feed + heatmap points
- `GET|POST /api/messages` → activity messaging
- `GET /api/notifications` → user notifications
- `GET /api/ai-plan` → AI social workout plan suggestions

## Matching Engine
`lib/matching.ts` combines weighted scores from:
- Distance radius
- Shared activities
- Skill compatibility
- Time overlap
- Goal alignment

## Extra Features Implemented
- Gamification dashboard (streak, XP, badges, leaderboard)
- Reputation/trust model in Prisma
- Admin moderation page + feature flag visibility
- Confetti on strong match
- Realtime architecture with Socket.io service
- Dockerized deployment workflow
- Calendar sync/health integrations are scaffold-ready via feature flags

## Production Considerations
- Run Socket.io in its own autoscaled service (ECS/Fargate/Fly/Railway worker)
- Use PgBouncer and Redis cluster for connection stability
- Add rate-limits + abuse prevention on chat and match endpoints
- Use signed uploads (S3/GCS) for avatars/activity images
- Add web push workers (FCM/APNs bridge)
- Enforce moderation pipeline and audit logging
- Add OTel tracing + product analytics hooks

## Future AI Enhancements
- LLM-powered dynamic intro prompts for matched users
- No-show risk prediction with intervention nudges
- Group composition optimizer for balanced skill/social dynamics
- Adaptive weekly plans using attendance and health data
