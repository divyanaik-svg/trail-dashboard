# Product Requirements Document — PNW Trail Conditions Dashboard
Version 1.0

## 1. Problem Statement
PNW hikers lack a single view combining trail status, weather, and historical
trend, leading to poor trip planning and wasted effort on unsuitable trailheads.

## 2. Target Users
- Weekend hikers planning 1–2 trips/week in WA
- Data-curious outdoor enthusiasts who want trend context, not just a snapshot
- Divya herself, as the primary "dogfooding" user and portfolio audience (recruiters/hiring managers evaluating a data analytics portfolio piece)

## 3. User Stories
1. As a hiker, I want to see current trail status at a glance, so I can quickly rule out closed/hazardous trails.
2. As a hiker, I want to filter trails by region, difficulty, and status, so I only see relevant options.
3. As a hiker, I want to see current weather for a trail, so I know what conditions to expect on-site.
4. As a hiker, I want to see a trend of recent condition reports, so I know if conditions are improving or worsening.
5. As a hiker, I want to search by trail name, so I can check a specific trail I already have in mind.

## 4. Core Features

| Feature | Description | Priority | Acceptance Criteria |
|---|---|---|---|
| Trail summary cards | Status, region, difficulty, last updated | Must Have | Given trails exist in the dataset, the dashboard renders one card per trail with a color-coded status badge and a human-readable "last updated" date, within 2s of page load. |
| Region/difficulty/status filters | Dropdown filters on the dashboard | Must Have | Given a filter is selected, only trails matching that filter appear in the grid, and the count updates immediately with no page reload. |
| Search by name | Text search box | Must Have | Given a search string, only trails whose name contains that string (case-insensitive) appear; an empty result shows the EmptyState component, not a blank screen. |
| Trend chart | Line chart of condition reports over time | Must Have | Given a trail with 2+ condition reports, clicking the card opens a detail view showing a chart with one point per report, ordered by date, with hoverable notes. |
| Weather display | Current temp + forecast summary per trail | Should Have | Given a trail, its card shows temperature, forecast summary, and precipitation chance sourced from the weather service, or an explicit "unavailable" state if the call fails. |
| Trail detail modal | Expanded single-trail view | Should Have | Given a trail card is clicked, a modal opens showing full status, weather, and trend without navigating away from the dashboard. |

## 5. Non-Functional Requirements
- Dashboard loads and renders the trail grid in under 2 seconds for 15–50 trails
- Responsive layout usable on a phone screen at a trailhead
- No raw API JSON or stack traces shown to the user — errors render as readable EmptyState messages
- All API responses use a consistent error shape: `{ error: string, code: string }`

## 6. Out of Scope (v1)
1. User accounts / authentication
2. Real-time GPS tracking
3. Trail route navigation / turn-by-turn directions
4. User-submitted trip reports
5. Push notifications / alerts
6. Multi-state coverage beyond Washington
7. Offline mode
8. Automated WTA scraping (rejected as a build-time risk — see Idea Brief)

## 7. Success Metrics
- 15 real PNW trails represented with accurate name/region/difficulty/coordinates
- Every Must Have feature passes its acceptance criterion in a manual walkthrough
- Trend chart renders correctly for a trail with a status change (e.g., closed → open)
- Full stack (API + frontend) runs end-to-end from a single `npm run` in each folder

## 8. Open Questions
- ~~Is WTA data accessible?~~ Resolved — no, use curated dataset (see Idea Brief)
- Should weather auto-refresh on an interval? Deferred to v2 — out of scope for this build

## 9. Constraints
- No paid APIs — free tier / self-hosted data only
- Portfolio project timeline: single focused build session
- Must run locally without external service dependencies (sandbox network restrictions prevented live NOAA calls during development — see Debugging Journal)
