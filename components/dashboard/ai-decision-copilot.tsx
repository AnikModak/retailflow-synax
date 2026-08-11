"use client";

import { BrainCircuit, CheckCircle2, ChevronRight, ShieldAlert, Sparkles } from "lucide-react";
import { formatNumber } from "@/lib/utils";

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

export function AIDecisionCopilot({ item }: { item: InventoryItem }) {
  const reasons = [
    item.riskFactors.coveragePressure >= 60
      ? `Coverage is tight at ${item.daysOfCover.toFixed(1)} days versus a ${item.leadTime}-day supplier lead time.`
      : "Planning coverage currently exceeds supplier lead time.",
    item.riskFactors.demandPressure >= 60
      ? "Recent demand pressure is elevated and increases the chance of a stockout."
      : "Recent demand pressure is moderate.",
    item.riskFactors.leadTimeExposure >= 50
      ? "Supplier lead time creates meaningful exposure if demand accelerates."
      : "Supplier lead-time exposure is currently manageable.",
  ];

  const action =
    item.orderQuantity > 0
      ? `Prepare a ${formatNumber(item.orderQuantity)}-unit replenishment order and verify supplier lead time before purchase.`
      : "Do not place an immediate order; continue monitoring the next forecast window.";

  return (
    <div className="rounded-2xl border border-primary-200 dark:border-primary-900 bg-primary-50/60 dark:bg-primary-950/20 p-5">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold">Decision Copilot</p>
              <span className="badge badge-info">Explainable</span>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
              Converts the measured risk signals into an auditable next action — no black-box inventory claim.
            </p>
          </div>
        </div>
        <div className="text-left md:text-right">
          <p className="text-xs text-neutral-500">Priority</p>
          <p className="text-xl font-black">{item.riskScore}/100</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5 mt-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-300">
            Why this product?
          </p>
          <div className="space-y-2 mt-3">
            {reasons.map((reason) => (
              <div key={reason} className="flex gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                <span>{reason}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-white/80 dark:bg-neutral-900/60 border border-primary-200 dark:border-primary-900 p-4">
          <div className="flex items-center gap-2 text-primary-700 dark:text-primary-300">
            <ShieldAlert className="w-4 h-4" />
            <p className="text-xs font-bold uppercase tracking-wider">Recommended action</p>
          </div>
          <p className="font-semibold mt-2">{action}</p>
          <div className="flex items-center gap-2 text-xs text-neutral-500 mt-3">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Demand × lead time + safety stock → planning target</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
