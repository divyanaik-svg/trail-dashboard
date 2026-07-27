import { useEffect, useState } from "react";
import type { Trail, WeatherSnapshot } from "../types";
import { StatusBadge } from "./StatusBadge";
import { fetchTrailWeather } from "../services/api";

export function TrailCard({ trail, onSelect }: { trail: Trail; onSelect: (t: Trail) => void }) {
  const [weather, setWeather] = useState<WeatherSnapshot | null | "error">(null);

  useEffect(() => {
    let cancelled = false;
    fetchTrailWeather(trail.id)
      .then((w) => { if (!cancelled) setWeather(w); })
      .catch(() => { if (!cancelled) setWeather("error"); });
    return () => { cancelled = true; };
  }, [trail.id]);

  return (
    <button
      onClick={() => onSelect(trail)}
      className="flex flex-col gap-2 rounded-xl bg-white p-4 text-left shadow-sm ring-1 ring-stone-200 transition hover:shadow-md hover:ring-emerald-300"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-stone-800">{trail.name}</h3>
        <StatusBadge status={trail.status} />
      </div>
      <p className="text-sm text-stone-500">{trail.region} · {trail.difficulty}</p>
      <p className="text-xs text-stone-400">
        {trail.lastUpdated ? `Last report: ${trail.lastUpdated}` : "No reports yet"}
      </p>
      <div className="mt-1 text-sm text-stone-600">
        {weather === null && <span className="text-stone-400">Loading weather…</span>}
        {weather === "error" && <span className="text-red-500">Weather unavailable</span>}
        {weather && weather !== "error" && (
          <span>{weather.tempF}°F · {weather.forecastSummary} · {weather.precipChance}% precip</span>
        )}
      </div>
    </button>
  );
}
