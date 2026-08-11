"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Gauge,
  TrendingUp,
} from "lucide-react";
import { formatNumber } from "@/lib/utils";
import { AIDecisionCopilot } from "@/components/dashboard/ai-decision-copilot";

interface InventoryItem {
  product: string;
  category: string;
  avgSales: number;
  currentStock: number;
  daysOfCover: number;
  riskScore: number;
  orderQuantity: number;
  reorderPoint: number;
  leadTime: number;
  safetyStock: number;
  status: "reorder-needed" | "low-stock" | "optimal";
  riskFactors: {
    demandPressure: number;
    coveragePressure: number;
    leadTimeExposure: number;
  };
}

interface IntelligenceData {
  inventory: InventoryItem[];
}

export function RetailIntelligence() {
  const [data, setData] = useState<IntelligenceData | null>(null);

  useEffect(() => {
    fetch("/api/inventory/calculate")
      .then((res) => res.json())
      .then((json) => setData(json.data))
      .catch((error) => console.error("Failed to load intelligence:", error));
  }, []);

  const priority = useMemo(
    () => [...(data?.inventory ?? [])].sort((a, b) => b.riskScore - a.riskScore)[0],
    [data]
  );

  if (!data || !priority) {
    return <div className="card p-6 animate-pulse h-96 bg-neutral-100 dark:bg-neutral-900" />;
  }

  const isUrgent = priority.status === "reorder-needed";

  return (
    <div className="card overflow-hidden">
      <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950 flex items-center justify-center">
            <BrainCircuit className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold text-primary-600">
              Retail Intelligence
            </p>
            <h3 className="text-xl font-bold">What should the retailer do next?</h3>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className={`rounded-xl p-4 border ${
          isUrgent
            ? "border-red-200 bg-red-50 dark:border-red-950 dark:bg-red-950/20"
            : "border-amber-200 bg-amber-50 dark:border-amber-950 dark:bg-amber-950/20"
        }`}>
          <div className="flex items-start gap-3">
            <AlertTriangle className={`w-5 h-5 mt-0.5 ${isUrgent ? "text-red-600" : "text-amber-600"}`} />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{priority.product} needs attention</p>
                <span className={`badge ${isUrgent ? "badge-danger" : "badge-warning"}`}>
                  Risk {priority.riskScore}/100
                </span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                {priority.daysOfCover} days of planning cover against a {priority.leadTime}-day supplier lead time.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Mini label="Demand / day" value={formatNumber(priority.avgSales)} />
          <Mini label="Planning stock" value={formatNumber(priority.currentStock)} />
          <Mini label="Reorder point" value={formatNumber(priority.reorderPoint)} />
          <Mini label="Suggested order" value={formatNumber(priority.orderQuantity)} />
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="w-4 h-4 text-primary-600" />
            <p className="text-sm font-semibold">Why is this high priority?</p>
          </div>
          <div className="space-y-3">
            <Factor label="Demand pressure" value={priority.riskFactors.demandPressure} />
            <Factor label="Coverage pressure" value={priority.riskFactors.coveragePressure} />
            <Factor label="Lead-time exposure" value={priority.riskFactors.leadTimeExposure} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/60 p-4">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-xs font-semibold">Observed signal</span>
            </div>
            <p className="text-sm mt-2">
              Demand velocity is calculated from recent transaction history.
            </p>
          </div>
          <div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/60 p-4">
            <div className="flex items-center gap-2 text-primary-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-semibold">Planning logic</span>
            </div>
            <p className="text-sm mt-2">
              Reorder point = demand × lead time + safety stock.
            </p>
          </div>
        </div>

        <AIDecisionCopilot item={priority} />

        <div className="rounded-xl border border-primary-200 dark:border-primary-900 bg-primary-50/60 dark:bg-primary-950/20 p-4">
          <div className="text-sm font-semibold flex items-center gap-2">
            Recommended action
            <ArrowRight className="w-4 h-4" />
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            {priority.orderQuantity > 0
              ? `Prepare a replenishment order for ${formatNumber(priority.orderQuantity)} units and verify supplier lead time before purchase.`
              : "No immediate replenishment is required; continue monitoring demand."}
          </p>
        </div>
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/60 p-3">
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="font-bold mt-1">{value}</p>
    </div>
  );
}

function Factor({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span>{label}</span>
        <span className="font-semibold">{value}/100</span>
      </div>
      <div className="h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
        <div
          className={`h-full rounded-full ${
            value >= 70 ? "bg-red-500" : value >= 40 ? "bg-amber-500" : "bg-green-500"
          }`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
