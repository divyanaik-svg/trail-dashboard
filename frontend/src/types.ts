export type TrailStatus = "open" | "caution" | "closed" | "unknown";

export interface Trail {
  id: number;
  name: string;
  region: string;
  difficulty: "Easy" | "Moderate" | "Hard";
  lat: number;
  lng: number;
  status: TrailStatus;
  lastUpdated: string | null;
}

export interface ConditionReport {
  id: number;
  trailId: number;
  reportDate: string;
  status: TrailStatus;
  snowLevel: number;
  notes: string;
  source: string;
}

export interface WeatherSnapshot {
  id: number;
  trailId: number;
  fetchedAt: string;
  tempF: number;
  precipChance: number;
  forecastSummary: string;
}

export interface TrailFilters {
  region?: string;
  difficulty?: string;
  status?: string;
  search?: string;
}
