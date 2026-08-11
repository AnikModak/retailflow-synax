import {
  TrendingUp,
  Package,
  BarChart3,
  Zap,
  ShieldCheck,
  Database,
  Clock,
  Brain,
} from "lucide-react";

const features = [
  {
    icon: Database,
    title: "Transaction Intelligence",
    description:
      "Normalize retail transaction data into daily revenue, units, product and category signals.",
    color: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: TrendingUp,
    title: "Demand Forecasting",
    description:
      "Project near-term demand with a transparent trend and weekly-seasonality model.",
    color: "text-cyan-600 dark:text-cyan-400",
  },
  {
    icon: Package,
    title: "Reorder Planning",
    description:
      "Calculate reorder points, safety stock, days of cover and recommended order quantities.",
    color: "text-green-600 dark:text-green-400",
  },
  {
    icon: Brain,
    title: "Explainable Decisions",
    description:
      "Show the signals behind each risk score instead of hiding the recommendation behind a black box.",
    color: "text-orange-600 dark:text-orange-400",
  },
  {
    icon: BarChart3,
    title: "Executive Dashboard",
    description:
      "Turn thousands of transactions into a concise decision queue for the retailer.",
    color: "text-purple-600 dark:text-purple-400",
  },
  {
    icon: Zap,
    title: "Scenario Ready",
    description:
      "Stress-test demand changes before making a replenishment decision.",
    color: "text-yellow-600 dark:text-yellow-400",
  },
  {
    icon: Clock,
    title: "Backtested Forecast",
    description:
      "Evaluate the forecasting approach on a historical holdout using MAE, RMSE and MAPE.",
    color: "text-cyan-600 dark:text-cyan-400",
  },
  {
    icon: ShieldCheck,
    title: "Honest Data Boundaries",
    description:
      "Separate observed transaction data from planning assumptions such as on-hand inventory.",
    color: "text-red-600 dark:text-red-400",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-neutral-50 dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">
            Product intelligence
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            From transactions to action
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            RetailFlow is built around one decision loop: observe demand, predict
            what is next, identify risk, and recommend the next action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="card p-6 hover:shadow-lg transition-all duration-300 group"
              >
                <div
                  className={`w-12 h-12 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${feature.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
