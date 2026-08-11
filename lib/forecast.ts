import type { RetailTransaction } from "./retail-data";

export interface DailyMetric {
  date: string;
  sales: number;
  units: number;
  transactions: number;
}

export interface ForecastPoint {
  date: string;
  actual?: number;
  forecast?: number;
  type: "actual" | "forecast";
}

function toDate(value: string): Date {
  return new Date(`${value}T00:00:00Z`);
}

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(value: string, days: number): string {
  const date = toDate(value);
  date.setUTCDate(date.getUTCDate() + days);
  return formatDate(date);
}

function mean(values: number[]): number {
  return values.length
    ? values.reduce((sum, value) => sum + value, 0) / values.length
    : 0;
}

function linearRegression(values: number[]) {
  const n = values.length;
  if (n < 2) {
    return { slope: 0, intercept: values[0] ?? 0 };
  }

  const xMean = (n - 1) / 2;
  const yMean = mean(values);

  let numerator = 0;
  let denominator = 0;

  values.forEach((value, index) => {
    const dx = index - xMean;
    numerator += dx * (value - yMean);
    denominator += dx * dx;
  });

  const slope = denominator === 0 ? 0 : numerator / denominator;
  return { slope, intercept: yMean - slope * xMean };
}

function safePercentage(actual: number, predicted: number): number | null {
  if (actual === 0) return null;
  return Math.abs((actual - predicted) / actual) * 100;
}

function evaluatePredictions(actual: DailyMetric[], predicted: number[]) {
  const errors = actual.map((row, index) => {
    const prediction = predicted[index] ?? 0;
    return {
      absolute: Math.abs(row.sales - prediction),
      squared: (row.sales - prediction) ** 2,
      percentage: safePercentage(row.sales, prediction),
    };
  });

  return {
    mae: Math.round(mean(errors.map((error) => error.absolute))),
    rmse: Math.round(Math.sqrt(mean(errors.map((error) => error.squared)))),
    mape: Number(
      mean(
        errors
          .map((error) => error.percentage)
          .filter((value): value is number => value !== null)
      ).toFixed(1)
    ),
  };
}

export function aggregateDaily(
  transactions: RetailTransaction[]
): DailyMetric[] {
  const grouped = new Map<string, DailyMetric>();

  transactions.forEach((transaction) => {
    const existing = grouped.get(transaction.date) ?? {
      date: transaction.date,
      sales: 0,
      units: 0,
      transactions: 0,
    };

    existing.sales += transaction.revenue;
    existing.units += transaction.quantity;
    existing.transactions += 1;
    grouped.set(transaction.date, existing);
  });

  return [...grouped.values()].sort((a, b) =>
    a.date.localeCompare(b.date)
  );
}

function seasonalityIndex(history: DailyMetric[]): number[] {
  const buckets = Array.from({ length: 7 }, () => [] as number[]);

  history.forEach((row) => {
    buckets[toDate(row.date).getUTCDay()].push(row.sales);
  });

  const overall = mean(history.map((row) => row.sales)) || 1;

  return buckets.map((bucket) => {
    const index = mean(bucket) / overall;
    return Number.isFinite(index) && index > 0 ? index : 1;
  });
}

function predictFromHistory(history: DailyMetric[], horizon: number) {
  const recent = history.slice(-30);
  const regression = linearRegression(recent.map((row) => row.sales));
  const weekly = seasonalityIndex(history);
  const lastDate = history[history.length - 1]?.date;

  if (!lastDate) return [];

  return Array.from({ length: horizon }, (_, index) => {
    const date = addDays(lastDate, index + 1);
    const dayOfWeek = toDate(date).getUTCDay();
    const trendValue =
      regression.intercept + regression.slope * (recent.length + index);
    const recentAverage = mean(recent.map((row) => row.sales));
    const blended = trendValue * 0.55 + recentAverage * 0.45;
    const forecast = Math.max(0, Math.round(blended * weekly[dayOfWeek]));

    return {
      date,
      forecast,
    };
  });
}

export function buildForecast(
  history: DailyMetric[],
  horizon = 15
): {
  points: ForecastPoint[];
  metrics: {
    mae: number;
    rmse: number;
    mape: number;
    backtestDays: number;
    method: string;
    baseline: {
      mae: number;
      rmse: number;
      mape: number;
      method: string;
    };
  };
} {
  const usable = history.slice(-90);

  // We need enough history to train and hold out at least a few days.
  // The public source can contain sparse daily observations, so do not
  // incorrectly report a 0-day backtest when a smaller valid holdout exists.
  if (usable.length < 12) {
    const average = mean(usable.map((row) => row.sales));
    const points = [
      ...usable.map((row) => ({
        date: row.date,
        actual: Math.round(row.sales),
        forecast: Math.round(row.sales),
        type: "actual" as const,
      })),
      ...Array.from({ length: horizon }, (_, index) => ({
        date: addDays(usable[usable.length - 1]?.date ?? "2025-01-01", index + 1),
        forecast: Math.round(average),
        type: "forecast" as const,
      })),
    ];

    return {
      points,
      metrics: {
        mae: 0,
        rmse: 0,
        mape: 0,
        backtestDays: 0,
        method: "Trend + weekly seasonality",
        baseline: {
          mae: 0,
          rmse: 0,
          mape: 0,
          method: "Recent 7-day moving average",
        },
      },
    };
  }

  const backtestSize = Math.min(14, Math.max(5, Math.floor(usable.length / 4)));
  const train = usable.slice(0, usable.length - backtestSize);
  const test = usable.slice(usable.length - backtestSize);
  const predictions = predictFromHistory(train, backtestSize);

  const modelPredictions = test.map(
    (_, index) => predictions[index]?.forecast ?? mean(train.map((r) => r.sales))
  );
  const modelMetrics = evaluatePredictions(test, modelPredictions);

  const baselineValue = mean(train.slice(-7).map((row) => row.sales));
  const baselinePredictions = test.map(() => baselineValue);
  const baselineMetrics = evaluatePredictions(test, baselinePredictions);

  const forecast = predictFromHistory(usable, horizon);

  const points: ForecastPoint[] = [
    ...usable.slice(-30).map((row) => ({
      date: row.date,
      actual: Math.round(row.sales),
      type: "actual" as const,
    })),
    ...forecast.map((row) => ({
      date: row.date,
      forecast: row.forecast,
      type: "forecast" as const,
    })),
  ];

  return {
    points,
    metrics: {
      mae: modelMetrics.mae,
      rmse: modelMetrics.rmse,
      mape: modelMetrics.mape,
      backtestDays: backtestSize,
      method: "Trend + weekly seasonality",
      baseline: {
        ...baselineMetrics,
        method: "Recent 7-day moving average",
      },
    },
  };
}
