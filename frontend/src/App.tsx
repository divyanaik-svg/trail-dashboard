import { useEffect, useMemo, useState } from "react";
import type { Trail, TrailFilters } from "./types";
import { fetchTrails } from "./services/api";
import { FilterBar } from "./components/FilterBar";
import { TrailCard } from "./components/TrailCard";
import { TrailDetail } from "./components/TrailDetail";
import { EmptyState } from "./components/EmptyState";

export default function App() {
  const [trails, setTrails] = useState<Trail[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TrailFilters>({});
  const [selected, setSelected] = useState<Trail | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    fetchTrails(filters)
      .then((data) => { if (!cancelled) setTrails(data); })
      .catch((err) => { if (!cancelled) setError(err.message); });
    return () => { cancelled = true; };
  }, [filters]);

  const regions = useMemo(
    () => Array.from(new Set((trails ?? []).map((t) => t.region))).sort(),
    [trails]
  );

  return (
    <div className="min-h-screen bg-stone-100">
      <header className="border-b border-stone-200 bg-white px-6 py-4">
        <h1 className="text-xl font-bold text-stone-800">PNW Trail Conditions</h1>
        <p className="text-sm text-stone-500">Live weather + curated condition reports for 15 PNW trails</p>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-6">
        <FilterBar filters={filters} regions={regions} onFilterChange={setFilters} />

        <div className="mt-6">
          {error && <EmptyState message={`Couldn't load trails: ${error}`} />}
          {!error && trails === null && (
            <div className="py-16 text-center text-stone-400">Loading trails…</div>
          )}
          {!error && trails !== null && trails.length === 0 && (
            <EmptyState message="No trails match your filters. Try broadening your search." />
          )}
          {!error && trails !== null && trails.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {trails.map((t) => (
                <TrailCard key={t.id} trail={t} onSelect={setSelected} />
              ))}
            </div>
          )}
        </div>
      </main>

      {selected && <TrailDetail trail={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
