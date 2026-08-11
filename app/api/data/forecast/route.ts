import { NextResponse } from "next/server";
import { aggregateDaily, buildForecast } from "@/lib/forecast";
import { getDataSource, getRetailTransactions } from "@/lib/retail-data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const transactions = await getRetailTransactions();
    const daily = aggregateDaily(transactions);
    const result = buildForecast(daily, 15);

    return NextResponse.json({
      success: true,
      data: {
        points: result.points,
        metrics: result.metrics,
        source: getDataSource(transactions),
      },
    });
  } catch (error) {
    console.error("Failed to build forecast:", error);

    return NextResponse.json(
      { success: false, error: "Failed to build forecast" },
      { status: 500 }
    );
  }
}
