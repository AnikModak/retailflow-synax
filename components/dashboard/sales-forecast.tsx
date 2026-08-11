"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { ChartSkeleton } from "./skeletons";
import { formatCurrency } from "@/lib/utils";

interface ForecastPoint {
  date: string;
  actual?: number;
  forecast?: number;
  type: "actual" | "forecast";
}

interface ForecastResponse {
  points: ForecastPoint[];
  metrics: {
    mae: number;
    rmse: number;
    mape: number;
    backtestDays: number;
    method: string;
    baseline: {
      mae: number;
      rmse: number;
      mape: number;
      method: string;
    };
  };
}

export function SalesForecasting() {
  const [result, setResult] = useState<ForecastResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/data/forecast")
      .then((res) => res.json())
      .then((json) => setResult(json.data))
      .catch((error) => console.error("Failed to fetch forecast:", error))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !result) return <ChartSkeleton />;

  return (
    <div className="card p-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
        <div>
          <h3 className="h4">Demand Forecast</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            15-day projection using trend + weekly seasonality
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="badge badge-info">
            MAPE {result.metrics.backtestDays > 0 ? `${result.metrics.mape}%` : "N/A"}
          </span>
          <span className={`badge ${result.metrics.backtestDays > 0 ? "badge-success" : "badge-warning"}`}>
            {result.metrics.backtestDays > 0
              ? `Backtest ${result.metrics.backtestDays} days`
              : "Insufficient history"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="rounded-lg bg-neutral-50 dark:bg-neutral-800/60 p-3">
          <p className="text-xs text-neutral-500">MAE</p>
          <p className="font-semibold mt-1">
            {formatCurrency(result.metrics.mae)}
          </p>
        </div>
        <div className="rounded-lg bg-neutral-50 dark:bg-neutral-800/60 p-3">
          <p className="text-xs text-neutral-500">RMSE</p>
          <p className="font-semibold mt-1">
            {formatCurrency(result.metrics.rmse)}
          </p>
        </div>
        <div className="rounded-lg bg-neutral-50 dark:bg-neutral-800/60 p-3">
          <p className="text-xs text-neutral-500">Model</p>
          <p className="font-semibold mt-1 text-xs leading-4">
            {result.metrics.method}
          </p>
        </div>
        {(() => {
          const hasBaseline = result.metrics.backtestDays > 0 && result.metrics.baseline.mape > 0;
          const improvement = hasBaseline
            ? ((result.metrics.baseline.mape - result.metrics.mape) / result.metrics.baseline.mape) * 100
            : 0;
          return (
            <div className={`rounded-lg p-3 ${!hasBaseline ? "bg-neutral-50 dark:bg-neutral-800/60" : improvement >= 0 ? "bg-green-50 dark:bg-green-950/30" : "bg-red-50 dark:bg-red-950/30"}`}>
              <p className={`text-xs ${!hasBaseline ? "text-neutral-500" : improvement >= 0 ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}>vs baseline</p>
              <p className="font-semibold mt-1">
                {hasBaseline ? `${Math.abs(improvement).toFixed(1)}% ${improvement >= 0 ? "better" : "worse"}` : "Validation pending"}
              </p>
              <p className="text-[11px] text-neutral-500 mt-1">
                {hasBaseline ? `MAPE ${result.metrics.mape}% vs ${result.metrics.baseline.mape}%` : "Need more daily observations for validation"}
              </p>
            </div>
          );
        })()}
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={result.points}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(0,0,0,0.1)"
              className="dark:stroke-neutral-800"
            />
            <XAxis
              dataKey="date"
              stroke="currentColor"
              style={{ fontSize: "10px" }}
              tickFormatter={(value) => String(value).slice(5)}
            />
            <YAxis stroke="currentColor" style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid rgba(0, 0, 0, 0.1)",
                borderRadius: "8px",
              }}
              formatter={(value) => formatCurrency(Number(value))}
            />
            <ReferenceLine
              x={result.points.find((point) => point.type === "forecast")?.date}
              stroke="#737373"
              strokeDasharray="4 4"
              label="Forecast"
            />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#0284c7"
              strokeWidth={3}
              dot={false}
              name="Observed"
              connectNulls={false}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="#f59e0b"
              strokeWidth={3}
              strokeDasharray="7 5"
              dot={false}
              name="Forecast"
              connectNulls={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="caption mt-4">
        Validation uses a historical holdout on the latest observed window.
        Metrics are model error measures, not a claim of forecast accuracy. The holdout uses the latest observed days and is only shown when enough daily observations are available.
      </p>
    </div>
  );
}
