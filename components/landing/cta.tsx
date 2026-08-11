import Link from "next/link";
import { ArrowRight, Database, BrainCircuit, PackageCheck } from "lucide-react";

const steps = [
  { icon: Database, title: "Observed data", subtitle: "Transaction history" },
  { icon: BrainCircuit, title: "Forecast", subtitle: "Trend + seasonality" },
  { icon: PackageCheck, title: "Action", subtitle: "Replenishment planning" },
];

export function CTA() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-900 dark:to-primary-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48" />

      <div className="relative max-w-4xl mx-auto px-4 md:px-6 text-center space-y-8">
        <p className="text-sm uppercase tracking-[0.2em] text-white/70 font-semibold">
          Observe · Predict · Decide
        </p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
          Turn retail data into the next action.
        </h2>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
          Explore the decision engine and see how transaction history becomes
          a forecast, a risk score and a replenishment recommendation.
        </p>

        <div className="flex justify-center pt-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-white text-primary-600 font-semibold hover:shadow-lg transition-all duration-200 group"
          >
            Open Decision Engine
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 text-left">
          {steps.map(({ icon: Icon, title, subtitle }) => (
            <div
              key={title}
              className="rounded-xl bg-white/10 border border-white/10 p-4"
            >
              <Icon className="w-5 h-5 text-white mb-3" />
              <p className="text-white font-semibold text-sm">{title}</p>
              <p className="text-white/70 text-xs mt-1">{subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
