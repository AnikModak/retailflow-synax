import { NextResponse } from "next/server";
import { getDataSource, getRetailTransactions } from "@/lib/retail-data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const transactions = await getRetailTransactions();
    const source = getDataSource(transactions);
    return NextResponse.json({
      ok: true,
      status: source.mode === "bundled-demo" ? "demo" : "healthy",
      source: source.mode,
      transactionCount: transactions.length,
      checkedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: false, status: "error" }, { status: 500 });
  }
}
