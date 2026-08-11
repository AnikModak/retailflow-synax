"use client";

import { useEffect, useState } from "react";
import { Database, Info, ShieldCheck } from "lucide-react";

interface SourceInfo {
  mode: string;
  label: string;
  transactionCount: number;
  dateFrom: string | null;
  dateTo: string | null;
  note: string;
  currency: string;
}

export function DataSourceBanner() {
  const [source, setSource] = useState<SourceInfo | null>(null);

  useEffect(() => {
    fetch("/api/data/generate")
      .then((res) => res.json())
      .then((json) => setSource(json.data.source))
      .catch(() => null);
  }, []);

  if (!source) return null;

  const isDemo = source.mode === "bundled-demo";

  return (
    <div
      className={`rounded-xl border p-4 ${
        isDemo
          ? "border-amber-200 bg-amber-50 dark:border-amber-950 dark:bg-amber-950/20"
          : "border-blue-200 bg-blue-50 dark:border-blue-950 dark:bg-blue-950/20"
      }`}
    >
      <div className="flex items-start gap-3">
        {isDemo ? (
          <Info className="w-5 h-5 text-amber-600 mt-0.5" />
        ) : (
          <Database className="w-5 h-5 text-blue-600 mt-0.5" />
        )}
        <div className="min-w-0">
          <p className="font-semibold text-sm">{source.label}</p>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
            {source.transactionCount.toLocaleString()} transactions
            {source.dateFrom && source.dateTo
              ? ` · ${source.dateFrom} → ${source.dateTo}`
              : ""}
          </p>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
            {source.note}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-[11px] text-neutral-500">
            <span>Currency convention: <strong>{source.currency}</strong></span>
            <span>Forecast: <strong>trend + weekly seasonality</strong></span>
            <span>Inventory: <strong>planning baseline</strong></span>
          </div>
          <div className="mt-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/40 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
              Source & assumptions
            </div>
            <p className="text-[11px] text-neutral-500 mt-1">
              Historical transactions are observed data. Planning stock assumes 5 days of cover because the public source does not provide live on-hand stock. Forecast metrics are backtested error measures, not guaranteed accuracy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
