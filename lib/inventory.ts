export interface InventoryInputs {
  avgDailySales: number;
  leadTime: number;
  safetyStock: number;
  currentStock: number;
  demandTrendPct?: number;
}

export interface InventoryResult {
  avgDailySales: number;
  reorderPoint: number;
  targetStock: number;
  orderQuantity: number;
  currentStock: number;
  status: "reorder-needed" | "low-stock" | "optimal";
  daysUntilReorder: number;
  daysOfCover: number;
  riskScore: number;
  leadTime: number;
  safetyStock: number;
  riskFactors: {
    demandPressure: number;
    coveragePressure: number;
    leadTimeExposure: number;
  };
  demandTrendPct: number;
  recommendation: string;
}

/**
 * Single source of truth for replenishment math.
 *
 * Reorder point = lead-time demand + safety stock
 * Target stock = reorder point + one planning cycle of demand (7 days)
 * Order quantity = max(target stock - current stock, 0)
 *
 * This is deliberately explainable and is presented as a planning model,
 * not an automatic purchase-order recommendation.
 */
export function calculateInventory(inputs: InventoryInputs): InventoryResult {
  const avgDailySales = Math.max(0, inputs.avgDailySales);
  const leadTime = Math.max(1, inputs.leadTime);
  const safetyStock = Math.max(0, inputs.safetyStock);
  const currentStock = Math.max(0, inputs.currentStock);
  const demandTrendPct = inputs.demandTrendPct ?? 0;

  const reorderPoint = avgDailySales * leadTime + safetyStock;
  const targetStock = Math.ceil(reorderPoint + avgDailySales * 7);
  const orderQuantity = Math.max(0, Math.ceil(targetStock - currentStock));
  const daysOfCover = avgDailySales > 0 ? currentStock / avgDailySales : 999;

  const demandPressure = Math.min(
    100,
    Math.max(0, Math.round(50 + demandTrendPct * 1.5))
  );
  const coveragePressure = Math.min(
    100,
    Math.max(
      0,
      Math.round(100 - Math.min(100, (daysOfCover / (leadTime + 2)) * 100))
    )
  );
  const leadTimeExposure = Math.min(
    100,
    Math.round((leadTime / (leadTime + 7)) * 100)
  );

  const riskScore = Math.min(
    100,
    Math.max(
      0,
      Math.round(
        demandPressure * 0.3 +
          coveragePressure * 0.45 +
          leadTimeExposure * 0.25
      )
    )
  );

  const status =
    currentStock <= reorderPoint
      ? "reorder-needed"
      : currentStock <= reorderPoint * 1.2
        ? "low-stock"
        : "optimal";

  const daysUntilReorder = Math.max(
    0,
    Math.floor((currentStock - reorderPoint) / Math.max(avgDailySales, 1))
  );

  return {
    avgDailySales: Number(avgDailySales.toFixed(2)),
    reorderPoint: Math.round(reorderPoint),
    targetStock,
    orderQuantity,
    currentStock: Math.round(currentStock),
    status,
    daysUntilReorder,
    daysOfCover: Number(daysOfCover.toFixed(1)),
    riskScore,
    leadTime,
    safetyStock,
    riskFactors: { demandPressure, coveragePressure, leadTimeExposure },
    demandTrendPct: Number(demandTrendPct.toFixed(1)),
    recommendation:
      status === "reorder-needed"
        ? `Order ${Math.max(orderQuantity, 1)} units now`
        : status === "low-stock"
          ? "Prepare replenishment order"
          : "No immediate action required",
  };
}

export function scenarioInventory(base: InventoryResult, upliftPct: number) {
  const uplift = Math.max(0, upliftPct);
  const multiplier = 1 + uplift / 100;

  // Re-run the exact same inventory engine with stressed demand so the
  // scenario cannot drift away from the baseline replenishment logic.
  const scenario = calculateInventory({
    avgDailySales: base.avgDailySales * multiplier,
    leadTime: base.leadTime,
    safetyStock: base.safetyStock,
    currentStock: base.currentStock,
    demandTrendPct: base.demandTrendPct + uplift,
  });

  return {
    demand: scenario.avgDailySales,
    daysOfCover: scenario.daysOfCover,
    risk: scenario.riskScore,
    order: scenario.orderQuantity,
    extraUnits: Math.max(0, scenario.orderQuantity - base.orderQuantity),
    factors: scenario.riskFactors,
  };
}
