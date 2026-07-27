import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useEffect, useState } from "react";
import type { ConditionReport } from "../types";
import { fetchTrailHistory } from "../services/api";
import { EmptyState } from "./EmptyState";

const STATUS_TO_SCORE: Record<string, number> = { closed: 0, caution: 1, open: 2, unknown: 1 };

export function TrendChart({ trailId, trailName }: { trailId: number; trailName: string }) {
  const [data, setData] = useState<ConditionReport[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(null);
    fetchTrailHistory(trailId)
      .then((reports) => { if (!cancelled) setData(reports); })
      .catch((err) => { if (!cancelled) setError(err.message); });
    return () => { cancelled = true; };
  }, [trailId]);

  if (error) return <EmptyState message={`Couldn't load trend for ${trailName}: ${error}`} />;
  if (data === null) return <div className="py-10 text-center text-sm text-stone-400">Loading trend…</div>;
  if (data.length === 0) return <EmptyState message="No condition reports yet for this trail." />;

  const chartData = data.map((r) => ({
    date: r.reportDate.slice(5),
    condition: STATUS_TO_SCORE[r.status] ?? 1,
    status: r.status,
    notes: r.notes,
  }));

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
          <XAxis dataKey="date" fontSize={12} stroke="#78716c" />
          <YAxis
            domain={[0, 2]}
            ticks={[0, 1, 2]}
            tickFormatter={(v) => ["Closed", "Caution", "Open"][v]}
            fontSize={12}
            stroke="#78716c"
            width={60}
          />
          <Tooltip
            formatter={(_value, _name, item) => [item.payload.notes, item.payload.status]}
          />
          <Line type="stepAfter" dataKey="condition" stroke="#059669" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
