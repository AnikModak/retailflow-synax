"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartSkeleton } from "./skeletons";
import { formatCurrency } from "@/lib/utils";

interface ProductData {
  product: string;
  totalSales: number;
  totalUnits: number;
}

export function ProductAnalysis() {
  const [data, setData] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/data/generate")
      .then((res) => res.json())
      .then((json) => setData(json.data.productSales))
      .catch((error) => console.error("Failed to fetch product data:", error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ChartSkeleton />;

  return (
    <div className="card p-6">
      <div className="mb-6">
        <h3 className="h4">Top Products</h3>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
          Ranked by observed revenue
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data.slice(0, 6)}
            layout="vertical"
            margin={{ top: 5, right: 20, left: 110, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(0,0,0,0.1)"
              className="dark:stroke-neutral-800"
            />
            <XAxis type="number" stroke="currentColor" style={{ fontSize: "12px" }} />
            <YAxis
              dataKey="product"
              type="category"
              stroke="currentColor"
              width={100}
              style={{ fontSize: "10px" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid rgba(0, 0, 0, 0.1)",
                borderRadius: "8px",
              }}
              formatter={(value) => formatCurrency(Number(value))}
            />
            <Bar
              dataKey="totalSales"
              fill="#0284c7"
              radius={[0, 8, 8, 0]}
              name="Revenue"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
