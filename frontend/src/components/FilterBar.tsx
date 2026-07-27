import type { TrailFilters } from "../types";

interface Props {
  filters: TrailFilters;
  regions: string[];
  onFilterChange: (filters: TrailFilters) => void;
}

const DIFFICULTIES = ["Easy", "Moderate", "Hard"];
const STATUSES = ["open", "caution", "closed"];

export function FilterBar({ filters, regions, onFilterChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
      <input
        type="text"
        placeholder="Search trail name..."
        value={filters.search ?? ""}
        onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
        className="w-56 rounded-lg border border-stone-300 px-3 py-1.5 text-sm focus:border-emerald-500 focus:outline-none"
      />
      <select
        value={filters.region ?? ""}
        onChange={(e) => onFilterChange({ ...filters, region: e.target.value || undefined })}
        className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
      >
        <option value="">All regions</option>
        {regions.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
      <select
        value={filters.difficulty ?? ""}
        onChange={(e) => onFilterChange({ ...filters, difficulty: e.target.value || undefined })}
        className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
      >
        <option value="">All difficulties</option>
        {DIFFICULTIES.map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>
      <select
        value={filters.status ?? ""}
        onChange={(e) => onFilterChange({ ...filters, status: e.target.value || undefined })}
        className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
      >
        <option value="">All statuses</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>
        ))}
      </select>
    </div>
  );
}
