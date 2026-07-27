# PROJECT SPEC: PNW Trail Conditions Dashboard
Version: 1.0 | Status: Implemented

## 1. Overview
A React + TypeScript dashboard that shows PNW hikers a curated set of trails
with live weather, current condition status, and a historical trend chart —
combining data that today requires checking multiple separate sites.

## 2. Tech Stack
- Frontend: React 19 + TypeScript 5 + Vite 8
- Styling: Tailwind CSS v4
- Charts: Recharts
- Backend: Node.js 22 + Express 4
- Data: JSON seed module (local dev) → PostgreSQL/Supabase (production path)
- Hosting: Vercel (FE) + Railway (BE), not yet deployed — see README

## 3. Architecture
See `03_TECHNICAL_ARCHITECTURE.md` for full component list and interactions.
Summary: seed data → services (trailDataService, weatherService) → routes →
Express app ← API client ← React components ← App.tsx.

## 4. Data Model
- **Trail**: id, name, region, difficulty, lat, lng
- **ConditionReport**: id, trailId (FK), reportDate, status, snowLevel, notes, source
- **WeatherSnapshot**: id, trailId (FK), fetchedAt, tempF, precipChance, forecastSummary

## 5. API Design
- `GET /api/trails?region=&difficulty=&status=&search=` — list + filter trails
- `GET /api/trails/:id/history` — condition report history for one trail
- `GET /api/trails/:id/weather` — latest weather snapshot for one trail
- `GET /health` — health check

## 6. Implementation Tasks (as executed, dependency-ordered)

**Phase 1: Foundation**
- [x] Task 1: `Create server/data/seed.js exporting 15 real PNW trails (name, region, difficulty, lat, lng) plus condition reports and weather snapshots matching the data model.`

**Phase 2: Core API**
- [x] Task 2: `Create server/services/trailDataService.js with listTrails(filters), getTrailHistory(id), getTrailById(id) reading from seed.js.`
- [x] Task 3: `Create server/services/weatherService.js with getWeatherForTrail(id), shaped to match a normalized NOAA response so it's a drop-in replacement later.`
- [x] Task 4: `Create server/routes/trails.js with GET /, GET /:id/history, GET /:id/weather, returning 404 with { error, code } for unknown trail ids.`
- [x] Task 5: `Create server/index.js wiring the trails router, CORS, /health, and a consistent error-handling middleware.`

**Phase 3: Frontend Foundation**
- [x] Task 6: `Scaffold a Vite + React + TypeScript app in frontend/, add Tailwind v4 via @tailwindcss/vite, and create frontend/src/types.ts mirroring the backend response shapes.`
- [x] Task 7: `Create frontend/src/services/api.ts with fetchTrails(filters), fetchTrailHistory(id), fetchTrailWeather(id), each throwing on non-2xx responses using the { error, code } shape.`

**Phase 4: Components**
- [x] Task 8: `Create StatusBadge.tsx (props: status) and EmptyState.tsx (props: message) as atomic, reusable presentation components using Tailwind only.`
- [x] Task 9: `Create FilterBar.tsx (props: filters, regions, onFilterChange) rendering search input + region/difficulty/status dropdowns.`
- [x] Task 10: `Create TrendChart.tsx (props: trailId, trailName) using Recharts to plot condition history over time, with loading/error/empty states.`
- [x] Task 11: `Create TrailCard.tsx (props: trail, onSelect) rendering status, region, difficulty, last-updated, and live weather fetched on mount.`
- [x] Task 12: `Create TrailDetail.tsx (props: trail, onClose) as a modal combining StatusBadge and TrendChart for one selected trail.`

**Phase 5: Integration**
- [x] Task 13: `Wire App.tsx: fetch trails on filter change, derive region list from loaded trails, render FilterBar + TrailCard grid + conditional TrailDetail modal, with loading/error/empty states at the page level.`

**Phase 6: Verification**
- [x] Task 14: `Type-check with tsc --noEmit, build for production, serve with vite preview, and smoke-test every API endpoint plus the proxied frontend-to-backend path.`

## 7. Out of Scope
- User accounts / authentication
- Real-time GPS tracking or turn-by-turn navigation
- User-submitted trip reports
- Push notifications
- Multi-state coverage beyond Washington
- Automated WTA scraping
- Offline mode
- Auto-refreshing weather on an interval

## 8. Open Questions
- None blocking — all Plan Mode open questions were resolved before Edit Mode began (see PRD §8).
- Deferred, not blocking: should the seed data eventually move to a real Postgres instance? Yes, tracked as the clear next step in the Retrospective, not required for this deliverable.
