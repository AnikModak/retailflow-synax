"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Package, AlertCircle, Activity } from "lucide-react";
import { formatCurrency, formatNumber, getStatusBgColor } from "@/lib/utils";

interface DashboardData {
  summary: {
    totalProducts: number;
    totalRevenue: number;
    avgDailySales: number;
    totalUnits: number;
    revenueChange: number | null;
    hasRevenueComparison: boolean;
  };
}

interface InventorySummary {
  reorderNeeded: number;
  lowStock: number;
}

const KPICard = ({
  title,
  value,
  icon,
  trend,
  hasComparison = false,
  helper,
  status,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: number | null;
  hasComparison?: boolean;
  helper?: string;
  status?: string;
}) => (
  <div className="card p-[18px] hover:shadow-lg transition-all duration-300 group min-w-0">
    <div className="flex items-start justify-between gap-3 min-w-0">
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-2">
          {title}
        </p>
        <p className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 whitespace-nowrap overflow-hidden text-ellipsis" title={value}>
          {value}
        </p>
        {hasComparison && trend !== null && trend !== undefined ? (
          <p className={`text-xs font-semibold ${trend >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
            {trend >= 0 ? "↑" : "↓"} {Math.abs(trend).toFixed(1)}% vs previous 30 days
          </p>
        ) : helper ? (
          <p className="text-xs text-neutral-500 dark:text-neutral-400">{helper}</p>
        ) : null}
      </div>
      <div className={`shrink-0 p-[12px] rounded-xl bg-primary-100 dark:bg-primary-950 group-hover:scale-105 transition-transform ${status ? getStatusBgColor(status) : ""}`}>
        {icon}
      </div>
    </div>
  </div>
);

function formatCompactCurrency(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return formatCurrency(value);
}

export function KPICards() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [inventory, setInventory] = useState<InventorySummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/data/generate").then((res) => res.json()),
      fetch("/api/inventory/calculate").then((res) => res.json()),
    ])
      .then(([salesJson, inventoryJson]) => {
        setData(salesJson.data);
        setInventory(inventoryJson.data.summary);
      })
      .catch((error) => console.error("Failed to load KPIs:", error))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data || !inventory) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="card p-6 animate-pulse h-32 bg-neutral-200 dark:bg-neutral-800"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
      <KPICard
        title="Revenue · 30 Days"
        value={formatCompactCurrency(data.summary.totalRevenue)}
        icon={<TrendingUp className="w-6 h-6 text-primary-600" />}
        trend={data.summary.revenueChange}
        hasComparison={data.summary.hasRevenueComparison}
        helper="30-day observed revenue"
      />
      <KPICard
        title="Average Daily Revenue"
        value={formatCompactCurrency(data.summary.avgDailySales)}
        icon={<Activity className="w-6 h-6 text-amber-600" />}
        helper={`${formatNumber(data.summary.totalUnits)} units sold`}
      />
      <KPICard
        title="Products Analyzed"
        value={String(data.summary.totalProducts)}
        icon={<Package className="w-6 h-6 text-blue-600" />}
        helper="From transaction history"
      />
      <KPICard
        title="Reorder Attention"
        value={String(inventory.reorderNeeded + inventory.lowStock)}
        icon={<AlertCircle className="w-6 h-6 text-red-600" />}
        status="warning"
        helper={`${inventory.reorderNeeded} urgent · ${inventory.lowStock} watch`}
      />
    </div>
  );
}
