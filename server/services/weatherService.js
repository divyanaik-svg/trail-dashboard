import { weatherSnapshots } from "../data/seed.js";

/**
 * getWeatherForTrail
 * Returns the latest weather snapshot for a trail.
 *
 * NOTE: This currently reads from the local mock seed (weatherSnapshots).
 * In production this function is the ONLY place that changes to call the
 * live NOAA API (api.weather.gov/points/{lat},{lng} -> forecast URL).
 * The shape returned here already matches a normalized NOAA response so
 * the swap does not require touching any route or frontend code.
 */
export function getWeatherForTrail(trailId) {
  const snapshot = weatherSnapshots.find((w) => w.trailId === Number(trailId));
  if (!snapshot) return null;
  return snapshot;
}
