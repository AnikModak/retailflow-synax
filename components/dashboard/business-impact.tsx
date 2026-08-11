"use client";

import { useEffect, useState } from "react";
import { CircleDollarSign, ShieldCheck, ShoppingCart, TrendingDown } from "lucide-react";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface ImpactData {
  protectedExposure: number;
  productsAtRisk: number;
  recommendedUnits: number;
  inventoryActionRate: number;
}

export function BusinessImpact() {
  const [data, setData] = useState<ImpactData | null>(null);

  useEffect(() => {
    fetch("/api/inventory/calculate")
      .then((res) => res.json())
      .then((inventoryJson) => {
        const summary = inventoryJson.data.summary;
        setData({
          protectedExposure: Number(summary.replenishmentValue ?? 0),
          productsAtRisk: Number(summary.highRiskProducts ?? 0),
          recommendedUnits: Number(summary.recommendedUnits ?? 0),
          inventoryActionRate: Number(summary.actionRate ?? 0),
        });
      })
      .catch((error) => console.error("Failed to load business impact:", error));
  }, []);

  if (!data) {
    return <div className="card h-48 animate-pulse bg-neutral-100 dark:bg-neutral-900" />;
  }

  const cards = [
    {
      icon: CircleDollarSign,
      label: "Estimated replenishment value",
      value: formatCurrency(data.protectedExposure),
      note: "Planning value of recommended replenishment",
    },
    {
      icon: ShieldCheck,
      label: "High-risk products",
      value: data.productsAtRisk.toString(),
      note: "Risk score ≥ 70",
    },
    {
      icon: ShoppingCart,
      label: "Units recommended",
      value: formatNumber(data.recommendedUnits),
      note: "Current planning baseline",
    },
    {
      icon: TrendingDown,
      label: "Products needing action",
      value: `${data.inventoryActionRate.toFixed(1)}%`,
      note: "Portfolio share with a positive order quantity",
    },
  ];

  return (
    <div className="card p-6">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Business impact</p>
        <h3 className="h5 mt-1">Turn predictions into decisions</h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
          Transparent estimates derived from the current planning baseline — not realized savings.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {cards.map(({ icon: Icon, label, value, note }) => (
          <div key={label} className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4">
            <Icon className="w-5 h-5 text-primary-600" />
            <p className="text-xs text-neutral-500 mt-3">{label}</p>
            <p className="text-xl font-bold mt-1">{value}</p>
            <p className="text-[11px] text-neutral-500 mt-1">{note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
