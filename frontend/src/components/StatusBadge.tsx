import type { TrailStatus } from "../types";

const STYLES: Record<TrailStatus, string> = {
  open: "bg-emerald-100 text-emerald-800 border-emerald-300",
  caution: "bg-amber-100 text-amber-800 border-amber-300",
  closed: "bg-red-100 text-red-800 border-red-300",
  unknown: "bg-gray-100 text-gray-600 border-gray-300",
};

const LABELS: Record<TrailStatus, string> = {
  open: "Open",
  caution: "Caution",
  closed: "Closed",
  unknown: "Unknown",
};

export function StatusBadge({ status }: { status: TrailStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${STYLES[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {LABELS[status]}
    </span>
  );
}
