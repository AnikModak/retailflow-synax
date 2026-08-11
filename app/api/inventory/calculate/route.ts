import { NextResponse } from "next/server";
import { aggregateDaily } from "@/lib/forecast";
import { getRetailTransactions } from "@/lib/retail-data";
import { calculateInventory as calculateInventoryEngine } from "@/lib/inventory";

interface InventoryRequest {
  avgDailySales: number;
  leadTime: number;
  safetyStock: number;
  currentStock: number;
}

export async function POST(request: Request) {
  try {
    const body: InventoryRequest = await request.json();
    const result = calculateInventoryEngine({
      avgDailySales: body.avgDailySales,
      leadTime: body.leadTime,
      safetyStock: body.safetyStock,
      currentStock: body.currentStock,
    });

    return NextResponse.json({ success: true, data: result });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to calculate inventory" },
      { status: 400 }
    );
  }
}

export async function GET() {
  try {
    const transactions = await getRetailTransactions();
    const daily = aggregateDaily(transactions);
    const recentStart = daily.length > 30 ? daily[daily.length - 30].date : daily[0]?.date;

    const recentTransactions = recentStart
      ? transactions.filter((transaction) => transaction.date >= recentStart)
      : transactions;
    const previousStart = daily.length > 60 ? daily[daily.length - 60].date : null;
    const previousEnd = recentStart;

    const previousTransactions = previousStart && previousEnd
      ? transactions.filter(
          (transaction) =>
            transaction.date >= previousStart && transaction.date < previousEnd
        )
      : [];

    const productMap = new Map<
      string,
      {
        product: string;
        category: string;
        units: number;
        revenue: number;
        previousUnits: number;
      }
    >();

    recentTransactions.forEach((transaction) => {
      const existing = productMap.get(transaction.product) ?? {
        product: transaction.product,
        category: transaction.category,
        units: 0,
        revenue: 0,
        previousUnits: 0,
      };

      existing.units += transaction.quantity;
      existing.revenue += transaction.revenue;
      productMap.set(transaction.product, existing);
    });

    previousTransactions.forEach((transaction) => {
      const existing = productMap.get(transaction.product) ?? {
        product: transaction.product,
        category: transaction.category,
        units: 0,
        revenue: 0,
        previousUnits: 0,
      };
      existing.previousUnits += transaction.quantity;
      productMap.set(transaction.product, existing);
    });

    const products = [...productMap.values()]
      .filter((product) => product.units > 0)
      .map((product) => {
        const avgDailyUnits = product.units / 30;
        const previousDailyUnits = product.previousUnits / 30;
        const demandTrendPct =
          previousDailyUnits > 0
            ? ((avgDailyUnits - previousDailyUnits) / previousDailyUnits) * 100
            : 0;

        const leadTimeByCategory: Record<string, number> = {
          Bikes: 7,
          Components: 5,
          Clothing: 4,
          Accessories: 3,
        };

        const leadTime = leadTimeByCategory[product.category] ?? 4;
        const safetyStock = Math.max(2, Math.ceil(avgDailyUnits * 1.5));

        // The public transaction dataset has no on-hand inventory. We use a
        // deterministic planning baseline of five days of cover. This is a
        // transparent planning assumption, not a claim of live stock.
        const planningCoverDays = 5;
        const currentStock = Math.max(1, Math.ceil(avgDailyUnits * planningCoverDays));

        const result = calculateInventoryEngine({
          avgDailySales: avgDailyUnits,
          leadTime,
          safetyStock,
          currentStock,
          demandTrendPct,
        });

        return {
          product: product.product,
          category: product.category,
          avgSales: Number(avgDailyUnits.toFixed(1)),
          avgRevenue: Math.round(product.revenue / 30),
          ...result,
        };
      });

    const rankedInventory = [...products].sort((a, b) => {
      if (b.riskScore !== a.riskScore) return b.riskScore - a.riskScore;
      return b.orderQuantity - a.orderQuantity;
    });

    const recommendedUnits = products.reduce((sum, item) => sum + item.orderQuantity, 0);
    const productsWithAction = products.filter((item) => item.orderQuantity > 0);
    const highRiskProducts = products.filter((item) => item.riskScore >= 70);
    const replenishmentValue = products.reduce((sum, item) => {
      const unitValue = item.avgSales > 0 ? item.avgRevenue / item.avgSales : 0;
      return sum + item.orderQuantity * unitValue;
    }, 0);

    return NextResponse.json({
      success: true,
      data: {
        // The UI shows the 12 highest-priority products while summary metrics
        // are calculated across the complete product portfolio.
        inventory: rankedInventory.slice(0, 12),
        summary: {
          totalProducts: products.length,
          reorderNeeded: products.filter((item) => item.status === "reorder-needed").length,
          lowStock: products.filter((item) => item.status === "low-stock").length,
          optimal: products.filter((item) => item.status === "optimal").length,
          productsWithAction: productsWithAction.length,
          highRiskProducts: highRiskProducts.length,
          actionRate: products.length
            ? Number(((productsWithAction.length / products.length) * 100).toFixed(1))
            : 0,
          recommendedUnits,
          replenishmentValue: Math.round(replenishmentValue),
          inventoryMode: "planning-baseline",
          planningCoverDays: 5,
          methodology: "Lead-time demand + safety stock + 7-day planning cycle",
        },
      },
    });
  } catch (error) {
    console.error("Failed to calculate inventory:", error);

    return NextResponse.json(
      { success: false, error: "Failed to calculate inventory" },
      { status: 500 }
    );
  }
}
