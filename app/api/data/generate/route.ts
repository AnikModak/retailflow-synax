import { NextResponse } from "next/server";
import { aggregateDaily } from "@/lib/forecast";
import { getDataSource, getRetailTransactions } from "@/lib/retail-data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const transactions = await getRetailTransactions();
    const daily = aggregateDaily(transactions);

    const recent = daily.slice(-30);
    const previous = daily.slice(-60, -30);

    const totalRevenue = recent.reduce((sum, row) => sum + row.sales, 0);
    const previousRevenue = previous.reduce((sum, row) => sum + row.sales, 0);
    const hasRevenueComparison = recent.length === 30 && previous.length === 30;
    const revenueChange =
      !hasRevenueComparison || previousRevenue === 0
        ? null
        : Number((((totalRevenue - previousRevenue) / previousRevenue) * 100).toFixed(1));

    const totalUnits = recent.reduce((sum, row) => sum + row.units, 0);
    const totalTransactions = recent.reduce(
      (sum, row) => sum + row.transactions,
      0
    );

    const products = new Map<
      string,
      { product: string; category: string; totalSales: number; totalUnits: number }
    >();

    transactions.forEach((transaction) => {
      const existing = products.get(transaction.product) ?? {
        product: transaction.product,
        category: transaction.category,
        totalSales: 0,
        totalUnits: 0,
      };

      existing.totalSales += transaction.revenue;
      existing.totalUnits += transaction.quantity;
      products.set(transaction.product, existing);
    });

    const productSales = [...products.values()]
      .sort((a, b) => b.totalSales - a.totalSales)
      .slice(0, 8)
      .map((product) => ({
        ...product,
        avgSales: Math.round(product.totalUnits / Math.max(daily.length, 1)),
      }));

    const categories = new Set(transactions.map((transaction) => transaction.category)).size;
    const regions = new Set(transactions.map((transaction) => transaction.region)).size;

    return NextResponse.json({
      success: true,
      data: {
        dailySales: recent.map((row, index) => ({
          day: index + 1,
          date: row.date,
          sales: Math.round(row.sales),
          units: row.units,
          transactions: row.transactions,
        })),
        productSales,
        summary: {
          totalDays: recent.length,
          totalProducts: products.size,
          totalRevenue: Math.round(totalRevenue),
          avgDailySales: Math.round(totalRevenue / Math.max(recent.length, 1)),
          totalUnits,
          totalTransactions,
          revenueChange,
          hasRevenueComparison,
        },
        source: getDataSource(transactions),
        dataQuality: {
          categories,
          regions,
          normalizedRecords: transactions.length,
        },
      },
    });
  } catch (error) {
    console.error("Failed to load retail data:", error);

    return NextResponse.json(
      { success: false, error: "Failed to load retail data" },
      { status: 500 }
    );
  }
}
