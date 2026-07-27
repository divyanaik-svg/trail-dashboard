import { trails, conditionReports } from "../data/seed.js";

function latestReportFor(trailId) {
  const reports = conditionReports
    .filter((r) => r.trailId === trailId)
    .sort((a, b) => new Date(b.reportDate) - new Date(a.reportDate));
  return reports[0] || null;
}

export function listTrails({ region, difficulty, status, search } = {}) {
  return trails
    .map((t) => {
      const latest = latestReportFor(t.id);
      return {
        ...t,
        status: latest?.status || "unknown",
        lastUpdated: latest?.reportDate || null,
      };
    })
    .filter((t) => (region ? t.region === region : true))
    .filter((t) => (difficulty ? t.difficulty === difficulty : true))
    .filter((t) => (status ? t.status === status : true))
    .filter((t) =>
      search ? t.name.toLowerCase().includes(String(search).toLowerCase()) : true
    );
}

export function getTrailHistory(trailId) {
  return conditionReports
    .filter((r) => r.trailId === Number(trailId))
    .sort((a, b) => new Date(a.reportDate) - new Date(b.reportDate));
}

export function getTrailById(trailId) {
  return trails.find((t) => t.id === Number(trailId)) || null;
}
