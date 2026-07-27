# API Documentation

Base URL (local dev): `http://localhost:3001`

All error responses use the shape:
```json
{ "error": "Human-readable message", "code": "MACHINE_READABLE_CODE" }
```

---

## GET /health
Health check.

**Auth:** No

**Response `200`**
```json
{ "status": "ok" }
```

---

## GET /api/trails
List trails, with computed current status and last-updated date.

**Auth:** No

**Query parameters** (all optional)
| Param | Type | Description |
|---|---|---|
| `region` | string | Exact match, e.g. `Snoqualmie Pass` |
| `difficulty` | string | One of `Easy`, `Moderate`, `Hard` |
| `status` | string | One of `open`, `caution`, `closed` |
| `search` | string | Case-insensitive substring match on trail name |

**Response `200`**
```json
[
  {
    "id": 1,
    "name": "Mailbox Peak (New Trail)",
    "region": "Central Cascades",
    "difficulty": "Hard",
    "lat": 47.4633,
    "lng": -121.6764,
    "status": "open",
    "lastUpdated": "2026-07-20"
  }
]
```

**Errors:** None specific — always returns `200` with an array (empty array if no matches).

---

## GET /api/trails/:id/history
Condition report history for one trail, ascending by date.

**Auth:** No

**Path parameters**
| Param | Type | Description |
|---|---|---|
| `id` | integer | Trail id |

**Response `200`**
```json
[
  {
    "id": 24,
    "trailId": 15,
    "reportDate": "2026-06-22",
    "status": "closed",
    "snowLevel": 25,
    "notes": "Bridge washed out at creek crossing, trail closed pending repair.",
    "source": "manual-curated"
  },
  {
    "id": 25,
    "trailId": 15,
    "reportDate": "2026-07-21",
    "status": "open",
    "snowLevel": 0,
    "notes": "Bridge repaired, trail reopened.",
    "source": "manual-curated"
  }
]
```

**Errors**
| Status | Code | When |
|---|---|---|
| `404` | `TRAIL_NOT_FOUND` | No trail exists with the given id |

---

## GET /api/trails/:id/weather
Latest weather snapshot for one trail.

**Auth:** No

**Path parameters**
| Param | Type | Description |
|---|---|---|
| `id` | integer | Trail id |

**Response `200`**
```json
{
  "id": 2,
  "trailId": 2,
  "fetchedAt": "2026-07-27T08:00:00Z",
  "tempF": 59,
  "precipChance": 7,
  "forecastSummary": "Partly Cloudy"
}
```

**Errors**
| Status | Code | When |
|---|---|---|
| `404` | `TRAIL_NOT_FOUND` | No trail exists with the given id |
| `404` | `WEATHER_NOT_FOUND` | Trail exists but has no weather snapshot |

---

## Unhandled server errors
Any uncaught exception returns:

**Response `500`**
```json
{ "error": "Internal server error", "code": "INTERNAL_ERROR" }
```
