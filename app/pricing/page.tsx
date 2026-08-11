import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: 299,
      description: "Perfect for small retail stores",
      features: [
        "Up to 5 products",
        "Basic forecasting",
        "Weekly reports",
        "Email support",
        "30-day history",
      ],
    },
    {
      name: "Professional",
      price: 799,
      description: "For growing retail businesses",
      featured: true,
      features: [
        "Unlimited products",
        "Advanced forecasting",
        "Daily reports",
        "Priority support",
        "2-year history",
        "Multi-store support",
        "Custom alerts",
        "API access",
      ],
    },
    {
      name: "Enterprise",
      price: null,
      description: "Custom solutions for large retailers",
      features: [
        "Everything in Professional",
        "Dedicated account manager",
        "Custom integrations",
        "Real-time sync",
        "White-label options",
        "SLA guarantee",
        "Training & onboarding",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h1 className="h2">Simple, Transparent Pricing</h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Choose the perfect plan for your retail business
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`card p-8 flex flex-col relative ${
                plan.featured ? "ring-2 ring-primary-500 md:scale-105" : ""
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="h4 mb-2">{plan.name}</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6 text-sm">
                {plan.description}
              </p>

              {plan.price ? (
                <div className="mb-6">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-neutral-600 dark:text-neutral-400">
                    /month
                  </span>
                </div>
              ) : (
                <div className="mb-6 text-2xl font-semibold">
                  Custom Pricing
                </div>
              )}

              <button
                className={`mb-8 py-2 px-4 rounded-lg font-semibold transition-all ${
                  plan.featured
                    ? "btn-primary"
                    : "btn-secondary"
                }`}
              >
                Get Started
              </button>

              <ul className="space-y-3 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-950 dark:bg-amber-950/20 p-5 text-sm text-neutral-700 dark:text-neutral-300">
          <strong>Hackathon prototype note:</strong> these prices are illustrative UI only.
          RetailFlow does not process subscriptions or payments in this prototype.
        </div>
      </div>
    </div>
  );
}
