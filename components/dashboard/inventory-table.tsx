"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle, TrendingDown, Download } from "lucide-react";
import { formatNumber, getStatusBgColor, getStatusColor } from "@/lib/utils";
import { TableSkeleton } from "./skeletons";

interface InventoryItem {
  product: string;
  category: string;
  avgSales: number;
  reorderPoint: number;
  currentStock: number;
  status: "reorder-needed" | "low-stock" | "optimal";
  daysUntilReorder: number;
  orderQuantity: number;
  daysOfCover: number;
  riskScore: number;
}

const StatusIcon = ({ status }: { status: string }) => {
  if (status === "reorder-needed") {
    return <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />;
  }
  if (status === "low-stock") {
    return <TrendingDown className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
  }
  return <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />;
};

function StatusBadge({ status }: { status: string }) {
  const text =
    {
      "reorder-needed": "Reorder",
      "low-stock": "Watch",
      optimal: "Healthy",
    }[status] || status;

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusBgColor(
        status
      )} ${getStatusColor(status)}`}
    >
      <StatusIcon status={status} />
      {text}
    </span>
  );
}

export function InventoryTable() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/inventory/calculate")
      .then((res) => res.json())
      .then((json) => setInventory(json.data.inventory))
      .catch((error) => console.error("Failed to fetch inventory:", error))
      .finally(() => setLoading(false));
  }, []);

  const exportReport = () => {
    const headers = [
      "Product",
      "Category",
      "Avg Daily Units",
      "Planning Stock",
      "Reorder Point",
      "Days of Cover",
      "Risk Score",
      "Recommended Order",
      "Status",
    ];

    const rows = inventory.map((item) => [
      item.product,
      item.category,
      item.avgSales,
      item.currentStock,
      item.reorderPoint,
      item.daysOfCover,
      item.riskScore,
      item.orderQuantity,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "retailflow-reorder-plan.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (loading) return <TableSkeleton />;

  const priority = [...inventory].sort((a, b) => b.riskScore - a.riskScore);

  return (
    <div className="card overflow-hidden">
      <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h3 className="h4">Inventory Decision Queue</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
              Demand-driven replenishment planning
            </p>
          </div>

          <span className="badge badge-warning">
            Planning baseline · not live stock
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-neutral-50 dark:bg-neutral-800/50 border-b border-neutral-200 dark:border-neutral-800">
            <tr>
              {[
                "Product",
                "Avg Daily Units",
                "Planning Stock",
                "Days Cover",
                "Risk",
                "Reorder Point",
                "Action",
                "Status",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-3 text-left text-xs font-semibold text-neutral-600 dark:text-neutral-400 uppercase tracking-wider whitespace-nowrap"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {priority.map((item) => (
              <tr
                key={item.product}
                className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors"
              >
                <td className="px-5 py-4 whitespace-nowrap">
                  <p className="text-sm font-semibold">{item.product}</p>
                  <p className="text-xs text-neutral-500">{item.category}</p>
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-sm">
                  {item.avgSales}
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-sm font-semibold">
                  {formatNumber(item.currentStock)}
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-sm">
                  {item.daysOfCover}d
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
                      <div
                        className={`h-full ${
                          item.riskScore >= 70
                            ? "bg-red-500"
                            : item.riskScore >= 40
                              ? "bg-amber-500"
                              : "bg-green-500"
                        }`}
                        style={{ width: `${item.riskScore}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold">{item.riskScore}</span>
                  </div>
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-sm">
                  {formatNumber(item.reorderPoint)}
                </td>
                <td className="px-5 py-4 whitespace-nowrap text-sm font-semibold">
                  {item.orderQuantity > 0
                    ? `Order ${formatNumber(item.orderQuantity)}`
                    : "No action"}
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 bg-neutral-50 dark:bg-neutral-800/50 border-t border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Planning stock assumes 5 days of available cover. It is a transparent
          baseline, not a live warehouse balance; replace it with POS/ERP stock in production.
        </p>
        <button onClick={exportReport} className="btn-primary text-sm gap-2 shrink-0">
          <Download className="w-4 h-4" />
          Export Reorder Plan
        </button>
      </div>
    </div>
  );
}
