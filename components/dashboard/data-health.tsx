"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Database, Layers3, CalendarDays, Boxes } from "lucide-react";

interface HealthData {
  transactionCount: number;
  totalProducts: number;
  categories: number;
  regions: number;
  dateFrom: string | null;
  dateTo: string | null;
  mode: string;
  rawRecords: number;
  rejectedRecords: number;
  duplicateIds: number;
  missingDate: number;
  invalidQuantity: number;
  invalidRevenue: number;
}

export function DataHealth() {
  const [data, setData] = useState<HealthData | null>(null);

  useEffect(() => {
    fetch("/api/data/generate")
      .then((res) => res.json())
      .then((json) => {
        setData({
          transactionCount: json.data.source.transactionCount,
          totalProducts: json.data.summary.totalProducts,
          categories: json.data.dataQuality.categories,
          regions: json.data.dataQuality.regions,
          dateFrom: json.data.source.dateFrom,
          dateTo: json.data.source.dateTo,
          mode: json.data.source.mode,
          rawRecords: json.data.source.quality?.rawRecords ?? json.data.source.transactionCount,
          rejectedRecords: json.data.source.quality?.rejectedRecords ?? 0,
          duplicateIds: json.data.source.quality?.duplicateIds ?? 0,
          missingDate: json.data.source.quality?.missingDate ?? 0,
          invalidQuantity: json.data.source.quality?.invalidQuantity ?? 0,
          invalidRevenue: json.data.source.quality?.invalidRevenue ?? 0,
        });
      })
      .catch((error) => console.error("Failed to load data health:", error));
  }, []);

  if (!data) {
    return <div className="card h-40 animate-pulse bg-neutral-100 dark:bg-neutral-900" />;
  }

  const metrics = [
    [Database, "Valid transactions", data.transactionCount.toLocaleString()],
    [Boxes, "Products", data.totalProducts.toLocaleString()],
    [Layers3, "Categories", data.categories.toLocaleString()],
    [CalendarDays, "Regions", data.regions.toLocaleString()],
  ] as const;

  return (
    <div className="card p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 text-primary-600">
            <Database className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Data health</span>
          </div>
          <h3 className="h5 mt-1">Dataset validation</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            Metrics reflect the normalized records loaded by RetailFlow.
          </p>
        </div>
        <span className={`badge ${data.mode === "bundled-demo" ? "badge-warning" : "badge-success"} gap-1`}>
          <CheckCircle2 className="w-3 h-3" />
          {data.mode === "bundled-demo" ? "Bundled demo active" : "Public source loaded"}
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {metrics.map(([Icon, label, value]) => (
          <div key={label} className="rounded-xl bg-neutral-50 dark:bg-neutral-800/60 p-4">
            <Icon className="w-4 h-4 text-primary-600" />
            <p className="text-xs text-neutral-500 mt-2">{label}</p>
            <p className="text-lg font-bold mt-1">{value}</p>
          </div>
        ))}
      </div>


      <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-3">
        <QualityMetric label="Raw" value={data.rawRecords} />
        <QualityMetric label="Rejected" value={data.rejectedRecords} />
        <QualityMetric label="Duplicate IDs" value={data.duplicateIds} />
        <QualityMetric label="Bad dates" value={data.missingDate} />
        <QualityMetric label="Bad values" value={data.invalidQuantity + data.invalidRevenue} />
      </div>

      <p className="caption mt-4">
        Coverage: {data.dateFrom ?? "—"} → {data.dateTo ?? "—"} · Currency follows the source dataset.
      </p>
    </div>
  );
}


function QualityMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 p-3">
      <p className="text-[11px] text-neutral-500">{label}</p>
      <p className="text-sm font-bold mt-1">{value.toLocaleString()}</p>
    </div>
  );
}
