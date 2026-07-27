# Technical Architecture — PNW Trail Conditions Dashboard

## 1. Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Frontend | React + TypeScript + Vite | React 19, Vite 8, TS 5 |
| Styling | Tailwind CSS | v4 (CSS-first config, `@tailwindcss/vite`) |
| Charts | Recharts | latest |
| Backend | Node.js + Express | Node 22, Express 4 |
| Data (local dev) | JSON seed module | — |
| Data (production, per spec) | PostgreSQL (Supabase-hosted) | — |
| Deployment (recommended) | Vercel (FE) + Railway (BE) | — |

**Deviation from original PRD stack note:** Prisma + Postgres were specified in
planning, but the local build uses an in-memory JSON seed module instead of a
real database. This was a deliberate scope decision during Edit Mode (see
Retrospective) — the repository/service layer already matches how a Prisma
data-access layer would be structured, so swapping in real Postgres is a
service-layer change, not an architecture change.

## 2. System Components

| Component | Path | Responsibility |
|---|---|---|
| Seed data | `server/data/seed.js` | Holds curated trails, condition reports, weather snapshots |
| Trail data service | `server/services/trailDataService.js` | Reads/filters trail and condition-report data (repository layer) |
| Weather service | `server/services/weatherService.js` | Returns weather for a trail; isolated so it's the only file touched to go live with NOAA |
| Trails routes | `server/routes/trails.js` | HTTP layer — validates params, calls services, returns JSON |
| Express app | `server/index.js` | Wires routes, CORS, health check, error handling |
| API client | `frontend/src/services/api.ts` | Frontend's only point of contact with the backend |
| Shared types | `frontend/src/types.ts` | TypeScript interfaces mirroring backend response shapes |
| FilterBar | `frontend/src/components/FilterBar.tsx` | Region/difficulty/status/search controls |
| TrailCard | `frontend/src/components/TrailCard.tsx` | Single trail summary + live weather |
| TrendChart | `frontend/src/components/TrendChart.tsx` | Recharts line chart of condition history |
| TrailDetail | `frontend/src/components/TrailDetail.tsx` | Modal combining status + trend for one trail |
| StatusBadge / EmptyState | `frontend/src/components/` | Atomic, reusable presentation components |
| App | `frontend/src/App.tsx` | Page-level composition: filters + grid + modal |

## 3. Data Model

**Trail**
- id (PK), name, region, difficulty, lat, lng

**ConditionReport**
- id (PK), trailId (FK → Trail), reportDate, status (open/caution/closed), snowLevel, notes, source
- One-to-many: Trail → ConditionReport

**WeatherSnapshot**
- id (PK), trailId (FK → Trail), fetchedAt, tempF, precipChance, forecastSummary
- One-to-many: Trail → WeatherSnapshot (only latest is served in v1)

## 4. API Design

| Method | Path | Auth | Request | Response |
|---|---|---|---|---|
| GET | `/api/trails` | No | Query: `region?, difficulty?, status?, search?` | `Trail[]` with computed `status` + `lastUpdated` |
| GET | `/api/trails/:id/history` | No | Path: trail id | `ConditionReport[]`, ascending by date, or `404` if trail doesn't exist |
| GET | `/api/trails/:id/weather` | No | Path: trail id | `WeatherSnapshot`, or `404` if unavailable |
| GET | `/health` | No | — | `{ status: "ok" }` |

Errors always return `{ error: string, code: string }`.

## 5. Implementation Sequence (as executed)
1. **Foundation** — seed data model (trails, condition reports, weather)
2. **Core API** — Express routes + services, smoke-tested with curl
3. **Frontend scaffold** — Vite + TS + Tailwind v4 + shared types + API client
4. **Atomic components** — StatusBadge, EmptyState
5. **Composite components** — FilterBar, TrendChart, TrailCard, TrailDetail
6. **Page integration** — App.tsx wires filters → grid → modal
7. **Build + smoke test** — production build, preview server, full-stack verification

## 6. Top 3 Risks
1. **Local dev data is curated, not live.** Anyone reading the code should understand `weatherService.js` is a mock shaped like NOAA — swapping it is intentional future work, not a hidden gap.
2. **No database yet.** JSON-in-memory means data resets on server restart; acceptable for a portfolio demo, not for real users.
3. **No auth on `/api/admin/refresh`-style endpoints** — none exist yet in v1, but any future write endpoint needs auth designed in from the start, per Module 6's "auth bolted on last" anti-pattern.
