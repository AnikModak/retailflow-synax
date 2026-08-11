import { ArrowRight, Database, BrainCircuit, PackageCheck } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: Database,
    title: "1. Observe",
    text: "Ingest transaction history and turn raw rows into daily demand signals.",
  },
  {
    icon: BrainCircuit,
    title: "2. Predict",
    text: "Forecast the near-term revenue trajectory with an explainable model and historical backtest.",
  },
  {
    icon: PackageCheck,
    title: "3. Act",
    text: "Prioritize inventory risk and generate a replenishment recommendation.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-neutral-50 dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
            How it works
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            A decision engine, not just a dashboard
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Every screen is designed to move the retailer from raw sales history
            to a concrete replenishment decision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="card p-8">
                <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-950 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-7">
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/dashboard" className="btn-primary inline-flex gap-2">
            Explore the decision engine
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
