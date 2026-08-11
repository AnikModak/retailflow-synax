"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartSkeleton } from "./skeletons";
import { formatCurrency } from "@/lib/utils";

interface SalesData {
  day: number;
  date: string;
  sales: number;
}

export function SalesTrendChart() {
  const [data, setData] = useState<SalesData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/data/generate")
      .then((res) => res.json())
      .then((json) => setData(json.data.dailySales))
      .catch((error) => console.error("Failed to fetch sales data:", error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ChartSkeleton />;

  return (
    <div className="card p-6">
      <div className="mb-6">
        <h3 className="h4">Daily Revenue Trend</h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
          Observed transaction revenue · latest 30 days
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(0,0,0,0.1)"
              className="dark:stroke-neutral-800"
            />
            <XAxis
              dataKey="day"
              stroke="currentColor"
              style={{ fontSize: "12px" }}
            />
            <YAxis stroke="currentColor" style={{ fontSize: "12px" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid rgba(0, 0, 0, 0.1)",
                borderRadius: "8px",
              }}
              formatter={(value) => formatCurrency(Number(value))}
              labelFormatter={(label) => `Day ${label}`}
            />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#0ea5e9"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
              name="Revenue"
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
