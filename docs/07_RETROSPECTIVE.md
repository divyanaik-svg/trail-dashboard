# Retrospective

## What changed from the original plan
The Stage 3 architecture originally specified Prisma + PostgreSQL (Supabase)
as the database layer. During Edit Mode this was deliberately swapped for an
in-memory JSON seed module. The repository/service layer
(`trailDataService.js`, `weatherService.js`) was still built to match the
shape a Prisma-backed service would have — same function signatures, same
filtering logic — so this is a substitution at the data-access boundary, not
an architectural rewrite. The reason: the sandbox environment used to build
this couldn't reach a live Postgres instance or the real NOAA API (network
access is restricted to package registries), so building against a real DB
and a live weather API wasn't possible here. The architecture doc explicitly
flags this as a deviation rather than hiding it.

WTA scraping, flagged as the riskiest assumption all the way back in the
Idea Brief, was resolved before any code was written by choosing a curated
dataset instead — this is the one Plan Mode decision that shaped every layer
below it (data model, weather service isolation, and the "Should Have" vs
"Must Have" priority split in the PRD).

## What went wrong
Four real issues surfaced during the build (full detail in the Debugging
Journal): a Tailwind v4 API assumption that didn't hold, a misleading
`EADDRINUSE` error that was actually a false alarm, background processes
dying between shell commands, and — the most useful one — discovering that
`vite preview`'s proxy config is separate from the dev server's. None of
these were architecture-level failures; all were caught and fixed within
the same Edit Mode session because each task was scoped small enough to
isolate the actual cause quickly.

## Key learnings
Planning the weather service as its own isolated file, specifically because
the architecture doc called out "one-sentence responsibility per component,"
paid off directly — when the mock-vs-live data decision had to be made, only
one file was in scope. That's the clearest evidence in this project that the
Module 6 discipline (architecture-first, atomic tasks, review every diff)
produces real leverage rather than just documentation overhead. The spec is
implementation-ready: every Must Have feature's acceptance criterion was
verified against the running app, not just written down. The clear next
step, if this moves past portfolio-piece status, is swapping the seed module
for real Postgres and the mock weather service for a live NOAA call — both
scoped to single files by design.
