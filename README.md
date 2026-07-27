# PNW Trail Conditions Dashboard

A dashboard for PNW hikers that combines trail status, weather, and historical
condition trend for 15 curated Washington trails — built as a portfolio
project using the Plan Mode → Edit Mode vibe coding workflow.

## What it does
- Browse trail summary cards with live status, region, difficulty, and weather
- Filter by region, difficulty, or status; search by trail name
- Click a trail to see a trend chart of recent condition reports (e.g. closed → reopened)
- Full loading / error / empty states throughout — no raw JSON or stack traces shown to users

## Tech stack
- **Frontend:** React 19, TypeScript 5, Vite 8, Tailwind CSS v4, Recharts
- **Backend:** Node.js 22, Express 4
- **Data:** curated JSON seed data locally (see `docs/03_TECHNICAL_ARCHITECTURE.md` for why, and the production path to Postgres/Supabase)

## Project structure
```
trail-dashboard/
├── server/           # Express API
│   ├── data/seed.js  # 15 curated PNW trails, condition reports, weather
│   ├── services/      # trailDataService.js, weatherService.js
│   ├── routes/trails.js
│   └── index.js
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/
│       ├── services/api.ts
│       ├── types.ts
│       └── App.tsx
└── docs/              # Idea Brief, PRD, Architecture, Spec, Prompt Library,
                        # Debugging Journal, Retrospective
```

## Running locally

**Backend**
```bash
cd server
npm install
npm start
# API running on http://localhost:3001
```

**Frontend** (in a second terminal)
```bash
cd frontend
npm install
npm run dev
# App running on http://localhost:5173, proxying /api to :3001
```

To test the production build locally:
```bash
cd frontend
npm run build
npm run preview
# Serves the built app on http://localhost:4173, still proxying /api to :3001
```

## Environment variables
None required for local development — the app runs entirely on local seed
data with no external API keys.

For a production deployment with a real database and live weather data, you
would add:
| Variable | Used by | Purpose |
|---|---|---|
| `DATABASE_URL` | server | Postgres connection string (Supabase) |
| `VITE_API_URL` | frontend | Base URL of the deployed backend, used by the frontend build |

## Deployment guide (not yet deployed — steps to do it)
This repo is deploy-ready but has not been pushed to a live URL, since that
requires your own GitHub/Vercel/Railway accounts.

1. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/<your-username>/trail-dashboard.git
   git push -u origin master
   ```
2. **Deploy the backend to Railway**
   - Connect your GitHub repo, set the root directory to `server/`
   - Railway auto-detects `npm start`; no env vars required for the current seed-data version
   - Note the generated URL (e.g. `https://trail-dashboard-api.up.railway.app`)
3. **Deploy the frontend to Vercel**
   - Connect the same repo, set the root directory to `frontend/`
   - Set `VITE_API_URL` to the Railway URL from step 2
   - Update `frontend/src/services/api.ts` to use `import.meta.env.VITE_API_URL` as the base instead of the relative `/api` path (currently relies on the Vite dev/preview proxy, which doesn't exist in a static production deploy)
4. **Smoke test**: load the Vercel URL, confirm trail cards render, filters work, and clicking a card shows the trend chart with real data.

## Feature list
- ✅ Trail summary cards (status, region, difficulty, last updated)
- ✅ Region / difficulty / status filters
- ✅ Search by trail name
- ✅ Trend chart per trail (condition history)
- ✅ Live-shaped weather per trail
- ✅ Loading / error / empty states throughout
- ⬜ Live NOAA integration (currently mocked — isolated to one file, see architecture doc)
- ⬜ Live WTA data (rejected by design — see Idea Brief)
- ⬜ Deployed to a public URL (deploy-ready, needs your credentials — see above)

See `docs/` for the full Idea Brief, PRD, Technical Architecture, Vibe Coding
Spec, annotated Prompt Library, Debugging Journal, and Retrospective.
