import Link from "next/link";
import { ArrowRight, Database, ShieldCheck, TrendingUp } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-20 pb-12 flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-neutral-50 dark:from-neutral-950 dark:via-neutral-900 dark:to-primary-950/20" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-950 border border-primary-200 dark:border-primary-900 w-fit">
              <TrendingUp className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                Retail decision intelligence
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              Predict demand.
              <br />
              <span className="bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                Prevent stockouts.
              </span>
            </h1>

            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed">
              RetailFlow turns transaction history into demand forecasts,
              inventory risk scores and clear reorder actions—so retailers know
              what deserves attention next.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/dashboard" className="btn-primary text-lg gap-2 justify-center">
                Open Decision Engine <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#features" className="btn-secondary text-lg justify-center">
                See how it works
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex gap-3">
                <Database className="w-5 h-5 text-primary-600 mt-1" />
                <div>
                  <p className="font-semibold text-sm">Data-first</p>
                  <p className="text-xs text-neutral-500">Transaction-driven</p>
                </div>
              </div>
              <div className="flex gap-3">
                <TrendingUp className="w-5 h-5 text-primary-600 mt-1" />
                <div>
                  <p className="font-semibold text-sm">Forecasted</p>
                  <p className="text-xs text-neutral-500">Backtested model</p>
                </div>
              </div>
              <div className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-primary-600 mt-1" />
                <div>
                  <p className="font-semibold text-sm">Explainable</p>
                  <p className="text-xs text-neutral-500">Clear assumptions</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative bg-gradient-to-br from-primary-500/20 to-primary-600/20 backdrop-blur-xl rounded-2xl p-1 border border-primary-300/50 dark:border-primary-700/50">
              <div className="bg-white dark:bg-neutral-900 rounded-xl p-6 space-y-5 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-primary-600 font-semibold">
                      Retail Intelligence
                    </p>
                    <p className="text-xl font-bold mt-1">Decision Queue</p>
                  </div>
                  <span className="badge badge-warning">3 actions</span>
                </div>

                <div className="rounded-xl border border-red-200 bg-red-50 dark:border-red-950 dark:bg-red-950/20 p-4">
                  <p className="text-sm font-semibold">Stockout risk detected</p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                    Demand velocity is above available planning cover.
                  </p>
                  <div className="mt-3 h-2 rounded-full bg-red-100 dark:bg-red-950 overflow-hidden">
                    <div className="h-full w-[84%] bg-red-500 rounded-full" />
                  </div>
                  <div className="flex justify-between text-xs mt-2">
                    <span>Risk score</span>
                    <strong>84/100</strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-neutral-50 dark:bg-neutral-800 p-4">
                    <p className="text-xs text-neutral-500">Forecast</p>
                    <p className="text-lg font-bold mt-1">15 days</p>
                  </div>
                  <div className="rounded-lg bg-neutral-50 dark:bg-neutral-800 p-4">
                    <p className="text-xs text-neutral-500">Backtest</p>
                    <p className="text-lg font-bold mt-1">MAPE</p>
                  </div>
                </div>

                <div className="h-28 rounded-xl bg-gradient-to-br from-primary-50 to-neutral-50 dark:from-primary-950/30 dark:to-neutral-800 relative overflow-hidden">
                  <div className="absolute inset-x-5 bottom-6 h-px bg-primary-200 dark:bg-primary-800" />
                  <div className="absolute left-6 right-6 top-6 h-16 border-b-2 border-primary-500 rounded-[50%] rotate-[-5deg]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
