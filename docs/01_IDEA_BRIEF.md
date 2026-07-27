# Idea Brief — PNW Trail Conditions Dashboard

## Problem Statement
When PNW hikers try to decide which trail to hike this weekend, they struggle with
scattered, stale, or missing condition data — forcing them to check 4–5 different
sources (WTA, NOAA, Forest Service alerts, social media) and still risk showing up
to a closed or hazardous trail.

## Target User
Intermediate-to-experienced PNW hikers (25–45) who hike 2+ times per month, plan
trips a few days ahead, and currently cross-reference multiple sources before
committing to a trailhead.

## Value Proposition
This lets a hiker see trail readiness — status, weather, and recent trend — at a
glance, without checking five separate apps.

## MVP Scope (3 features max)
1. Trail summary cards with live weather + current condition status
2. Filter/search by region, difficulty, and status
3. Trend chart of recent condition reports per trail

## Biggest Assumption
That trail condition data can be meaningfully represented without a live WTA feed
(no public API exists), and that NOAA-shaped weather data adds real value even
when approximated per trailhead rather than hyper-local.

## Validation / Resolution
Resolved during Plan Mode: WTA scraping was rejected as a build-time risk (fragile,
ToS-uncertain). The spec uses a hand-curated condition dataset (15 real PNW
trails, real trail names/coordinates, plausible seasonal condition history) with a
weather service abstraction shaped exactly like a normalized NOAA response —
so swapping in the live NOAA API later is a one-file change, not a rebuild.
