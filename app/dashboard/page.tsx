"use client";

import { Suspense } from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import { KPICards } from "@/components/dashboard/kpi-cards";
import { SalesTrendChart } from "@/components/dashboard/sales-trend";
import { ProductAnalysis } from "@/components/dashboard/product-analysis";
import { SalesForecasting } from "@/components/dashboard/sales-forecast";
import { InventoryTable } from "@/components/dashboard/inventory-table";
import { RetailIntelligence } from "@/components/dashboard/retail-intelligence";
import { DataSourceBanner } from "@/components/dashboard/data-source-banner";
import { DemandScenarioSimulator } from "@/components/dashboard/demand-scenario-simulator";
import { BusinessImpact } from "@/components/dashboard/business-impact";
import { DataHealth } from "@/components/dashboard/data-health";
import { DashboardSkeleton } from "@/components/dashboard/skeletons";
import { PresentationMode } from "@/components/dashboard/presentation-mode";

const sections = [
  ["overview", "Overview"],
  ["intelligence", "Risk & Actions"],
  ["scenario", "Scenario"],
  ["forecast", "Forecast"],
  ["data-quality", "Data Quality"],
  ["inventory", "Inventory"],
] as const;

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <DashboardHeader />
      <PresentationMode />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-4">
        <nav className="sticky top-0 z-20 -mx-4 md:-mx-6 px-4 md:px-6 py-3 bg-neutral-50/95 dark:bg-neutral-950/95 backdrop-blur border-b border-neutral-200/80 dark:border-neutral-800/80">
          <div className="flex items-center gap-2 overflow-x-auto">
            {sections.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="shrink-0 rounded-full border border-neutral-200 dark:border-neutral-800 px-3 py-1.5 text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:border-primary-400 hover:text-primary-600 transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-8">
        <Suspense fallback={<DashboardSkeleton />}>
          <DataSourceBanner />
          <section aria-labelledby="dashboard-hero-title" className="card p-5 sm:p-6 overflow-hidden bg-gradient-to-br from-white to-primary-50/70 dark:from-neutral-900 dark:to-primary-950/20">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-600 dark:text-primary-400">Decision intelligence</p>
                <h2 id="dashboard-hero-title" className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">Turn retail history into the next best action.</h2>
                <p className="mt-2 max-w-3xl text-sm sm:text-base text-neutral-600 dark:text-neutral-400">Observe what happened, forecast what may happen next, explain the risk, and test the replenishment decision before acting.</p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0" aria-label="RetailFlow workflow">
                {["Observe", "Predict", "Explain", "Simulate", "Act"].map((step, index) => (
                  <span key={step} className="inline-flex items-center rounded-full border border-primary-200 bg-white px-3 py-1.5 text-xs font-semibold text-primary-700 dark:border-primary-900 dark:bg-neutral-900 dark:text-primary-300">
                    {index + 1}. {step}
                  </span>
                ))}
              </div>
            </div>
          </section>
          <KPICards />
        </Suspense>

        <section id="overview" aria-labelledby="performance-title" className="scroll-mt-24">
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Performance</p>
            <h2 id="performance-title" className="text-xl font-bold">What happened?</h2>
            <p className="text-sm text-neutral-500 mt-1">Observed transaction performance and product demand.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Suspense fallback={<div className="card h-96 animate-pulse" />}>
                <SalesTrendChart />
              </Suspense>
            </div>
            <Suspense fallback={<div className="card h-96 animate-pulse" />}>
              <ProductAnalysis />
            </Suspense>
          </div>
        </section>

        <section id="intelligence" aria-labelledby="decision-title" className="space-y-6 scroll-mt-24">
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Decision intelligence</p>
            <h2 id="decision-title" className="text-xl font-bold">What needs action?</h2>
            <p className="text-sm text-neutral-500 mt-1">Prioritize products, explain risk and test demand changes.</p>
          </div>
          <Suspense fallback={<div className="card h-96 animate-pulse" />}>
            <RetailIntelligence />
          </Suspense>
          <section id="scenario" aria-labelledby="scenario-nav-title" className="scroll-mt-24">
            <span id="scenario-nav-title" className="sr-only">Scenario intelligence</span>
            <Suspense fallback={<div className="card h-96 animate-pulse" />}>
              <DemandScenarioSimulator />
            </Suspense>
          </section>
          <Suspense fallback={<div className="card h-48 animate-pulse" />}>
            <BusinessImpact />
          </Suspense>
        </section>

        <section id="forecast" aria-labelledby="forecast-title" className="space-y-6 scroll-mt-24">
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Prediction</p>
            <h2 id="forecast-title" className="text-xl font-bold">What may happen next?</h2>
            <p className="text-sm text-neutral-500 mt-1">Forecast and historical backtesting against a simple baseline.</p>
          </div>
          <Suspense fallback={<div className="card h-96 animate-pulse" />}>
            <SalesForecasting />
          </Suspense>
        </section>

        <section id="data-quality" aria-labelledby="data-quality-title" className="scroll-mt-24">
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Trust & quality</p>
            <h2 id="data-quality-title" className="text-xl font-bold">Can I trust the data?</h2>
            <p className="text-sm text-neutral-500 mt-1">Validation, rejection counts and source disclosure are visible before decisions are made.</p>
          </div>
          <Suspense fallback={<div className="card h-40 animate-pulse" />}>
            <DataHealth />
          </Suspense>
        </section>

        <section id="inventory" aria-labelledby="inventory-title" className="scroll-mt-24">
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Execution</p>
            <h2 id="inventory-title" className="text-xl font-bold">What should be ordered?</h2>
            <p className="text-sm text-neutral-500 mt-1">A prioritized replenishment queue based on the planning baseline.</p>
          </div>
          <Suspense fallback={<div className="card h-96 animate-pulse" />}>
            <InventoryTable />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
