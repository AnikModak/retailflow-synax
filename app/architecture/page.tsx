import { ArrowDown, BrainCircuit, Database, LineChart, PackageCheck, ShieldAlert, Sparkles } from "lucide-react";
import Link from "next/link";

const stages = [
  { icon: Database, title: "Retail data", text: "Historical transactions are normalized into a consistent product, date, quantity and revenue schema." },
  { icon: LineChart, title: "Demand engine", text: "Daily demand is modeled with recent trend and weekly seasonality, then evaluated with a holdout backtest." },
  { icon: ShieldAlert, title: "Risk engine", text: "Demand velocity, planning coverage, lead time and safety stock are converted into a stockout-risk score." },
  { icon: PackageCheck, title: "Replenishment", text: "The engine calculates reorder points and recommended order quantities from the planning baseline." },
  { icon: BrainCircuit, title: "Decision layer", text: "Retail Intelligence explains the highest-priority action and lets users stress-test demand scenarios." },
];

export default function ArchitecturePage() {
  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-12">
        <Link href="/dashboard" className="btn-secondary text-sm mb-8">
          ← Back to Decision Engine
        </Link>

        <div className="max-w-3xl">
          <span className="badge badge-info">How RetailFlow works</span>
          <h1 className="h1 mt-4">From transaction data to a retail decision.</h1>
          <p className="body-lg text-neutral-600 dark:text-neutral-400 mt-4">
            RetailFlow is designed as a decision-support pipeline: observe demand, estimate what comes next,
            quantify inventory risk, and turn the result into an action a retailer can review.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {stages.map(({ icon: Icon, title, text }, index) => (
            <div key={title}>
              <div className="card p-6 flex gap-5 items-start">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-primary-100 dark:bg-primary-950 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider font-bold text-primary-600">0{index + 1}</p>
                  <h2 className="h5 mt-1">{title}</h2>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 max-w-3xl">{text}</p>
                </div>
              </div>
              {index < stages.length - 1 && (
                <div className="flex justify-center py-2">
                  <ArrowDown className="w-5 h-5 text-neutral-400" />
                </div>
              )}
            </div>
          ))}
        </div>


        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Security boundary</p>
            <h2 className="font-bold mt-1">No fake security claims</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
              This prototype does not claim enterprise authentication, compliance certification or production-grade access control. Production deployment should add SSO, RBAC, encrypted storage and audit logging.
            </p>
          </div>
          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Scale path</p>
            <h2 className="font-bold mt-1">Database-first ingestion</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
              Replace CSV ingestion with incremental POS/ERP events, persistent aggregation tables, caching and scheduled model refreshes as transaction volume grows.
            </p>
          </div>
          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">Decision boundary</p>
            <h2 className="font-bold mt-1">Human-in-the-loop</h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
              Recommendations are reviewable planning suggestions, not automatic purchase orders. A buyer remains responsible for the final action.
            </p>
          </div>
        </div>

        <div className="mt-10 card p-6 border-primary-200 dark:border-primary-900">
          <div className="flex items-center gap-2 text-primary-600">
            <Sparkles className="w-5 h-5" />
            <span className="font-bold">Production integration path</span>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2">
            The prototype uses a public transaction source and a clearly labeled 5-day planning-stock baseline.
            In production, the same pipeline can consume POS/ERP inventory feeds for live on-hand balances,
            supplier lead times and purchase orders.
          </p>
        </div>
      </div>
    </main>
  );
}
