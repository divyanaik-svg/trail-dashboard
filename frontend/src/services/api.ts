import type { Trail, ConditionReport, WeatherSnapshot, TrailFilters } from "../types";

const BASE = "/api/trails";

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export async function fetchTrails(filters: TrailFilters = {}): Promise<Trail[]> {
  const params = new URLSearchParams();
  if (filters.region) params.set("region", filters.region);
  if (filters.difficulty) params.set("difficulty", filters.difficulty);
  if (filters.status) params.set("status", filters.status);
  if (filters.search) params.set("search", filters.search);
  const res = await fetch(`${BASE}?${params.toString()}`);
  return handle<Trail[]>(res);
}

export async function fetchTrailHistory(trailId: number): Promise<ConditionReport[]> {
  const res = await fetch(`${BASE}/${trailId}/history`);
  return handle<ConditionReport[]>(res);
}

export async function fetchTrailWeather(trailId: number): Promise<WeatherSnapshot> {
  const res = await fetch(`${BASE}/${trailId}/weather`);
  return handle<WeatherSnapshot>(res);
}
