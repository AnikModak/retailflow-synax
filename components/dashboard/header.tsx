"use client";

import { Download, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

export function DashboardHeader() {
  const [isLoading, setIsLoading] = useState(false);
  const [systemStatus, setSystemStatus] = useState<"healthy" | "demo" | "error">("healthy");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((json) => setSystemStatus(json.status === "demo" ? "demo" : json.ok ? "healthy" : "error"))
      .catch(() => setSystemStatus("error"));
  }, []);

  const handleRefresh = () => {
    setIsLoading(true);
    window.location.reload();
  };

  const handlePresentationMode = () => {
    window.dispatchEvent(new CustomEvent("retailflow:presentation"));
  };

  const handleExport = async () => {
    try {
      const response = await fetch("/api/data/generate");
      const json = await response.json();
      const rows = json.data.dailySales as Array<{
        date: string;
        sales: number;
        units: number;
        transactions: number;
      }>;

      const csv = [
        ["Date", "Revenue", "Units", "Transactions"],
        ...rows.map((row) => [
          row.date,
          row.sales,
          row.units,
          row.transactions,
        ]),
      ]
        .map((row) => row.join(","))
        .join("\n");

      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "retailflow-sales-analysis.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export failed:", error);
    }
  };

  return (
    <div className="border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="h2 mb-2">Retail Decision Engine</h1>
              <span className={`badge ${systemStatus === "healthy" ? "badge-success" : systemStatus === "demo" ? "badge-info" : "badge-danger"}`}>
                {systemStatus === "healthy" ? "PUBLIC DATA PATH" : systemStatus === "demo" ? "BUNDLED DEMO" : "DATA CHECK"}
              </span>
              <span className={`badge ${systemStatus === "healthy" ? "badge-success" : systemStatus === "demo" ? "badge-info" : "badge-danger"}`}>
                {systemStatus === "healthy" ? "● System healthy" : systemStatus === "demo" ? "● Offline demo active" : "● Data check failed"}
              </span>
            </div>
            <p className="text-neutral-600 dark:text-neutral-400">
              Transaction intelligence, demand forecasting and replenishment planning
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handlePresentationMode}
              className="btn-primary gap-2"
              title="Open the judge-ready presentation overlay"
            >
              <span>🎤</span>
              Judge Mode
            </button>
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="btn-secondary gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button onClick={handleExport} className="btn-secondary gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
