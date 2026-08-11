"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  Calculator,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { scenarioInventory } from "@/lib/inventory";

interface InventoryItem {
  product: string;
  category: string;
  avgSales: number;
  avgDailySales?: number;
  avgRevenue?: number;
  currentStock: number;
  daysOfCover: number;
  riskScore: number;
  orderQuantity: number;
  reorderPoint: number;
  safetyStock: number;
  leadTime: number;
  demandTrendPct?: number;
  riskFactors: {
    demandPressure: number;
    coveragePressure: number;
    leadTimeExposure: number;
  };
  status: "reorder-needed" | "low-stock" | "optimal";
}

const SCENARIOS = [0, 10, 20, 30];

function scenarioFor(item: InventoryItem, uplift: number) {
  const base = {
    avgDailySales: item.avgDailySales ?? item.avgSales,
    reorderPoint: item.reorderPoint,
    targetStock: item.reorderPoint + item.avgSales * 7,
    orderQuantity: item.orderQuantity,
    currentStock: item.currentStock,
    status: item.status,
    daysUntilReorder: 0,
    daysOfCover: item.daysOfCover,
    riskScore: item.riskScore,
    leadTime: item.leadTime,
    safetyStock: item.safetyStock,
    demandTrendPct: item.demandTrendPct ?? 0,
    riskFactors: item.riskFactors,
    recommendation: "",
  };
  return scenarioInventory(base, uplift);
}

export function DemandScenarioSimulator() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [uplift, setUplift] = useState(20);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/inventory/calculate")
      .then((res) => res.json())
      .then((json) => {
        const rows = json.data.inventory as InventoryItem[];
        setInventory(rows);
        setSelectedProduct(rows[0]?.product ?? "");
      })
      .catch((error) => console.error("Failed to load scenario data:", error))
      .finally(() => setLoading(false));
  }, []);

  const item = useMemo(
    () => inventory.find((row) => row.product === selectedProduct) ?? inventory[0],
    [inventory, selectedProduct]
  );

  if (loading || !item) {
    return (
      <div className="card h-96 animate-pulse bg-neutral-100 dark:bg-neutral-900" />
    );
  }

  const baseline = scenarioFor(item, 0);
  const scenario = scenarioFor(item, uplift);
  const riskDelta = scenario.risk - baseline.risk;
  const unitValue = item.avgSales > 0 && item.avgRevenue ? item.avgRevenue / item.avgSales : 0;
  const exposure = Math.round(scenario.extraUnits * unitValue);

  return (
    <div className="card overflow-hidden">
      <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-primary-600 mb-2">
              <BrainCircuit className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Scenario intelligence
              </span>
            </div>
            <h3 className="h4">What if demand suddenly rises?</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              Stress-test replenishment decisions before demand changes.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={item.product}
              onChange={(event) => setSelectedProduct(event.target.value)}
              className="input-base text-sm max-w-[240px]"
              aria-label="Select product"
            >
              {inventory.map((row) => (
                <option key={row.product} value={row.product}>
                  {row.product}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold">Demand scenario</p>
              <p className="text-xs text-neutral-500 mt-1">
                Current baseline: 0% uplift
              </p>
            </div>
            <span className="badge badge-info">+{uplift}% demand</span>
          </div>

          <input
            type="range"
            min={0}
            max={30}
            step={10}
            value={uplift}
            onChange={(event) => setUplift(Number(event.target.value))}
            className="w-full accent-primary-600"
            aria-label="Demand uplift"
          />

          <div className="grid grid-cols-4 gap-2 mt-2">
            {SCENARIOS.map((value) => (
              <button
                key={value}
                onClick={() => setUplift(value)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold border transition-colors ${
                  uplift === value
                    ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300"
                    : "border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                }`}
              >
                {value === 0 ? "Baseline" : `+${value}%`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Metric
            label="Demand / day"
            value={formatNumber(Math.round(scenario.demand))}
            icon={<Activity className="w-4 h-4" />}
          />
          <Metric
            label="Days of cover"
            value={`${scenario.daysOfCover.toFixed(1)}d`}
            icon={<ShieldAlert className="w-4 h-4" />}
          />
          <Metric
            label="Risk score"
            value={`${scenario.risk}/100`}
            icon={riskDelta >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          />
          <Metric
            label="Recommended order"
            value={formatNumber(scenario.order)}
            icon={<Calculator className="w-4 h-4" />}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Risk movement
            </p>
            <div className="flex items-end gap-3 mt-3">
              <div>
                <p className="text-xs text-neutral-500">Baseline</p>
                <p className="text-2xl font-bold">{baseline.risk}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400 mb-1" />
              <div>
                <p className="text-xs text-neutral-500">Scenario</p>
                <p className={`text-2xl font-bold ${scenario.risk >= 70 ? "text-red-600" : scenario.risk >= 40 ? "text-amber-600" : "text-green-600"}`}>
                  {scenario.risk}
                </p>
              </div>
              <span className={`ml-auto badge ${riskDelta > 0 ? "badge-danger" : "badge-success"}`}>
                {riskDelta > 0 ? `+${riskDelta}` : riskDelta}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-primary-200 dark:border-primary-900 bg-primary-50/70 dark:bg-primary-950/20 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-300">
              Business exposure estimate
            </p>
            <p className="text-2xl font-bold mt-2">
              {exposure > 0 ? `$${formatNumber(exposure)}` : "—"}
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
              Estimated incremental demand value over 7 days; not a realized loss.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
            Why did the risk change?
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-4">
            <ScenarioFactor label="Demand pressure" baseline={baseline.factors.demandPressure} scenario={scenario.factors.demandPressure} />
            <ScenarioFactor label="Coverage pressure" baseline={baseline.factors.coveragePressure} scenario={scenario.factors.coveragePressure} />
            <ScenarioFactor label="Lead-time exposure" baseline={baseline.factors.leadTimeExposure} scenario={scenario.factors.leadTimeExposure} />
          </div>
          <p className="text-xs text-neutral-500 mt-4">
            The scenario reuses the same risk logic as the inventory engine; only demand is stressed.
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40 p-4">
          <p className="font-semibold">Recommended decision</p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            {uplift === 0
              ? "Use the current replenishment plan as the baseline."
              : scenario.order > 0
                ? `Under a +${uplift}% demand scenario, prepare an order for ${formatNumber(
                    scenario.order
                  )} units for ${item.product}.`
                : `No additional order is required for ${item.product} under this scenario.`}
          </p>
        </div>
      </div>
    </div>
  );
}

function ScenarioFactor({
  label,
  baseline,
  scenario,
}: {
  label: string;
  baseline: number;
  scenario: number;
}) {
  const delta = scenario - baseline;
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span>{label}</span>
        <span className={`font-semibold ${delta > 0 ? "text-red-600" : "text-green-600"}`}>
          {baseline} → {scenario}
        </span>
      </div>
      <div className="h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 mt-2 overflow-hidden">
        <div
          className={`h-full rounded-full ${scenario >= 70 ? "bg-red-500" : scenario >= 40 ? "bg-amber-500" : "bg-green-500"}`}
          style={{ width: `${scenario}%` }}
        />
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/60 p-4">
      <div className="flex items-center gap-2 text-neutral-500">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <p className="text-xl font-bold mt-2">{value}</p>
    </div>
  );
}
