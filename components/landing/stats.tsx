export function Stats() {
  const stats = [
    {
      value: "4",
      label: "Decision layers",
      description: "Observe → Forecast → Risk → Action",
    },
    {
      value: "15",
      label: "Forecast days",
      description: "Near-term planning horizon",
    },
    {
      value: "3",
      label: "Model metrics",
      description: "MAE · RMSE · MAPE",
    },
    {
      value: "1",
      label: "Priority queue",
      description: "The next action, not just another chart",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="text-center space-y-2 group hover:scale-105 transition-transform duration-300"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <h3 className="text-lg font-semibold">{stat.label}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
