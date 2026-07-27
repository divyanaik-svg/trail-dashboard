import type { Trail } from "../types";
import { TrendChart } from "./TrendChart";
import { StatusBadge } from "./StatusBadge";

export function TrailDetail({ trail, onClose }: { trail: Trail; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold text-stone-800">{trail.name}</h2>
            <p className="text-sm text-stone-500">{trail.region} · {trail.difficulty}</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600" aria-label="Close">✕</button>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <StatusBadge status={trail.status} />
          <span className="text-xs text-stone-400">
            {trail.lastUpdated ? `Last report: ${trail.lastUpdated}` : "No reports yet"}
          </span>
        </div>
        <div className="mt-4">
          <TrendChart trailId={trail.id} trailName={trail.name} />
        </div>
      </div>
    </div>
  );
}
