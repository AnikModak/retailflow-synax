export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="card p-6 animate-pulse space-y-3"
        >
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-24" />
          <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded w-32" />
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-20" />
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="card p-6 animate-pulse">
      <div className="h-6 bg-neutral-200 dark:bg-neutral-800 rounded w-32 mb-6" />
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-4 items-center">
            <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded flex-1" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="card p-6 animate-pulse">
      <div className="h-6 bg-neutral-200 dark:bg-neutral-800 rounded w-32 mb-6" />
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className="h-10 bg-neutral-200 dark:bg-neutral-800 rounded flex-1" />
            <div className="h-10 bg-neutral-200 dark:bg-neutral-800 rounded w-24" />
            <div className="h-10 bg-neutral-200 dark:bg-neutral-800 rounded w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}
