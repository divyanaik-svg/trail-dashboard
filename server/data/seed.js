// Seed data: 15 real PNW trails.
// Condition reports are hand-curated (see DECISIONS.md / README for why WTA
// scraping was rejected). Weather snapshots are shaped to match what the
// NOAA Points/Forecast API returns, so swapping the mock for a live call
// later is a drop-in replacement in weatherService.js.

export const trails = [
  { id: 1, name: "Mailbox Peak (New Trail)", region: "Central Cascades", difficulty: "Hard", lat: 47.4633, lng: -121.6764 },
  { id: 2, name: "Colchuck Lake", region: "Central Cascades", difficulty: "Hard", lat: 47.5453, lng: -120.8397 },
  { id: 3, name: "Rattlesnake Ledge", region: "North Bend", difficulty: "Easy", lat: 47.4324, lng: -121.7692 },
  { id: 4, name: "Mount Si", region: "North Bend", difficulty: "Hard", lat: 47.4854, lng: -121.7318 },
  { id: 5, name: "Snow Lake", region: "Snoqualmie Pass", difficulty: "Moderate", lat: 47.4227, lng: -121.4131 },
  { id: 6, name: "Franklin Falls", region: "Snoqualmie Pass", difficulty: "Easy", lat: 47.4033, lng: -121.4436 },
  { id: 7, name: "Lake 22", region: "Mountain Loop Highway", difficulty: "Moderate", lat: 48.0806, lng: -121.7414 },
  { id: 8, name: "Wallace Falls", region: "Skykomish Valley", difficulty: "Moderate", lat: 47.8697, lng: -121.6817 },
  { id: 9, name: "Heather Lake", region: "Mountain Loop Highway", difficulty: "Easy", lat: 48.0736, lng: -121.7328 },
  { id: 10, name: "Talapus and Olallie Lakes", region: "Snoqualmie Pass", difficulty: "Easy", lat: 47.4079, lng: -121.5233 },
  { id: 11, name: "Pratt Lake", region: "Snoqualmie Pass", difficulty: "Hard", lat: 47.4222, lng: -121.5217 },
  { id: 12, name: "Twin Falls", region: "North Bend", difficulty: "Easy", lat: 47.4522, lng: -121.7183 },
  { id: 13, name: "Poo Poo Point", region: "Issaquah", difficulty: "Moderate", lat: 47.5081, lng: -122.0364 },
  { id: 14, name: "Little Si", region: "North Bend", difficulty: "Easy", lat: 47.4881, lng: -121.7286 },
  { id: 15, name: "Denny Creek", region: "Snoqualmie Pass", difficulty: "Moderate", lat: 47.4147, lng: -121.4494 },
];

// status: open | caution | closed
export const conditionReports = [
  // Mailbox Peak
  { id: 1, trailId: 1, reportDate: "2026-07-01", status: "open", snowLevel: 0, notes: "Dry, dusty, hot exposed switchbacks.", source: "manual-curated" },
  { id: 2, trailId: 1, reportDate: "2026-07-10", status: "open", snowLevel: 0, notes: "Trail in good shape, water sources low.", source: "manual-curated" },
  { id: 3, trailId: 1, reportDate: "2026-07-20", status: "open", snowLevel: 0, notes: "Very hot, start early.", source: "manual-curated" },
  // Colchuck Lake
  { id: 4, trailId: 2, reportDate: "2026-06-15", status: "caution", snowLevel: 20, notes: "Snow patches near the lake basin, microspikes helpful.", source: "manual-curated" },
  { id: 5, trailId: 2, reportDate: "2026-07-01", status: "open", snowLevel: 5, notes: "Mostly melted out, boulder field still tricky.", source: "manual-curated" },
  { id: 6, trailId: 2, reportDate: "2026-07-18", status: "open", snowLevel: 0, notes: "Clear, permit required at Stuart Lake TH.", source: "manual-curated" },
  // Rattlesnake Ledge
  { id: 7, trailId: 3, reportDate: "2026-07-05", status: "open", snowLevel: 0, notes: "Busy on weekends, parking fills by 8am.", source: "manual-curated" },
  { id: 8, trailId: 3, reportDate: "2026-07-19", status: "open", snowLevel: 0, notes: "Trail in great shape.", source: "manual-curated" },
  // Mount Si
  { id: 9, trailId: 4, reportDate: "2026-07-03", status: "open", snowLevel: 0, notes: "Dry, rocky near haystack basin.", source: "manual-curated" },
  { id: 10, trailId: 4, reportDate: "2026-07-17", status: "open", snowLevel: 0, notes: "Good shape, warm.", source: "manual-curated" },
  // Snow Lake
  { id: 11, trailId: 5, reportDate: "2026-06-20", status: "caution", snowLevel: 30, notes: "Snow covers final descent to the lake, traction devices recommended.", source: "manual-curated" },
  { id: 12, trailId: 5, reportDate: "2026-07-12", status: "open", snowLevel: 5, notes: "Mostly clear now, small patches on north-facing slope.", source: "manual-curated" },
  // Franklin Falls
  { id: 13, trailId: 6, reportDate: "2026-07-14", status: "open", snowLevel: 0, notes: "Short, easy, good for families.", source: "manual-curated" },
  // Lake 22
  { id: 14, trailId: 7, reportDate: "2026-06-25", status: "caution", snowLevel: 15, notes: "Snow and blowdown near the lake basin.", source: "manual-curated" },
  { id: 15, trailId: 7, reportDate: "2026-07-15", status: "open", snowLevel: 0, notes: "Clear, waterfalls flowing well.", source: "manual-curated" },
  // Wallace Falls
  { id: 16, trailId: 8, reportDate: "2026-07-08", status: "open", snowLevel: 0, notes: "Good condition, muddy near creek crossings.", source: "manual-curated" },
  // Heather Lake
  { id: 17, trailId: 9, reportDate: "2026-07-02", status: "open", snowLevel: 0, notes: "Clear and shaded, good summer option.", source: "manual-curated" },
  // Talapus and Olallie Lakes
  { id: 18, trailId: 10, reportDate: "2026-07-09", status: "open", snowLevel: 0, notes: "Easy, buggy near the lakes in early summer.", source: "manual-curated" },
  // Pratt Lake
  { id: 19, trailId: 11, reportDate: "2026-06-28", status: "caution", snowLevel: 10, notes: "Snow patches on the ridge approach.", source: "manual-curated" },
  { id: 20, trailId: 11, reportDate: "2026-07-16", status: "open", snowLevel: 0, notes: "Clear, long day hike.", source: "manual-curated" },
  // Twin Falls
  { id: 21, trailId: 12, reportDate: "2026-07-11", status: "open", snowLevel: 0, notes: "Easy, popular with families.", source: "manual-curated" },
  // Poo Poo Point
  { id: 22, trailId: 13, reportDate: "2026-07-06", status: "open", snowLevel: 0, notes: "Paragliders often launching from the summit.", source: "manual-curated" },
  // Little Si
  { id: 23, trailId: 14, reportDate: "2026-07-13", status: "open", snowLevel: 0, notes: "Rocky scramble near the top, otherwise easy.", source: "manual-curated" },
  // Denny Creek
  { id: 24, trailId: 15, reportDate: "2026-06-22", status: "closed", snowLevel: 25, notes: "Bridge washed out at creek crossing, trail closed pending repair.", source: "manual-curated" },
  { id: 25, trailId: 15, reportDate: "2026-07-21", status: "open", snowLevel: 0, notes: "Bridge repaired, trail reopened.", source: "manual-curated" },
];

// Mock weather snapshots shaped like a normalized NOAA forecast response.
export const weatherSnapshots = trails.map((t, i) => ({
  id: i + 1,
  trailId: t.id,
  fetchedAt: "2026-07-27T08:00:00Z",
  tempF: 58 + (i % 10),
  precipChance: (i * 7) % 40,
  forecastSummary: i % 3 === 0 ? "Sunny" : i % 3 === 1 ? "Partly Cloudy" : "Chance of Showers",
}));
