import { promises as fs } from "fs";
import path from "path";
import { RETAIL_CURRENCY } from "./utils";

export interface RetailTransaction {
  id: string;
  date: string;
  product: string;
  category: string;
  quantity: number;
  unitPrice: number;
  revenue: number;
  region: string;
}

interface RawRow {
  [key: string]: string;
}

const REMOTE_DATA_URL =
  process.env.RETAILFLOW_DATA_URL ||
  "https://raw.githubusercontent.com/shizakhalidi/Retail-Sales-Data-EDA/main/Retail.csv";

let cachedTransactions: Promise<RetailTransaction[]> | null = null;

interface DataQualitySnapshot {
  rawRecords: number;
  validRecords: number;
  rejectedRecords: number;
  duplicateIds: number;
  missingDate: number;
  invalidQuantity: number;
  invalidRevenue: number;
}

let qualitySnapshot: DataQualitySnapshot = {
  rawRecords: 0, validRecords: 0, rejectedRecords: 0, duplicateIds: 0,
  missingDate: 0, invalidQuantity: 0, invalidRevenue: 0,
};

function parseCsvLine(line: string): string[] {
  const values: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      values.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  values.push(current.trim());
  return values;
}

function parseCsv(text: string): RawRow[] {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]);

  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return headers.reduce<RawRow>((row, header, index) => {
      row[header] = values[index] ?? "";
      return row;
    }, {});
  });
}

function numberValue(value: string | undefined): number {
  if (!value) return 0;
  const normalized = value.replace(/,/g, "").trim();
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeDate(value: string | undefined): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString().slice(0, 10);
}

function normalizeRows(rows: RawRow[]): RetailTransaction[] {
  const seenIds = new Set<string>();
  let rejectedRecords = 0;
  let missingDate = 0;
  let invalidQuantity = 0;
  let invalidRevenue = 0;
  let duplicateIds = 0;

  const normalized = rows
    .map((row, index) => {
      const date = normalizeDate(row.Orderdate || row.Date || row.InvoiceDate);
      const product =
        row.ProductName || row.Description || row.Product || row["Product Category"] || "Unknown Product";
      const category = row.Category || row["Product Category"] || "Uncategorized";
      const quantity = numberValue(row.OrderQuantity || row.Quantity || row.quantity);
      const revenue = numberValue(row.SalesAmount || row["Total Amount"] || row.Total_Amount);
      const unitPrice =
        numberValue(row.UnitPrice || row["Price per Unit"] || row.Price) ||
        (quantity > 0 ? revenue / quantity : 0);

      if (!date) missingDate += 1;
      if (quantity <= 0) invalidQuantity += 1;
      if (revenue <= 0) invalidRevenue += 1;

      if (!date || quantity <= 0 || revenue <= 0) {
        rejectedRecords += 1;
        return null;
      }

      const id = row.OrderNumber || row["Transaction ID"] || row.ID || `row-${index + 1}`;
      if (seenIds.has(id)) duplicateIds += 1;
      seenIds.add(id);

      return {
        id,
        date,
        product,
        category,
        quantity,
        unitPrice,
        revenue,
        region: row.SalesRegion || row.Country || "Unknown",
      } satisfies RetailTransaction;
    })
    .filter((row): row is RetailTransaction => Boolean(row))
    .sort((a, b) => a.date.localeCompare(b.date));

  qualitySnapshot = {
    rawRecords: rows.length,
    validRecords: normalized.length,
    rejectedRecords,
    duplicateIds,
    missingDate,
    invalidQuantity,
    invalidRevenue,
  };

  return normalized;
}

async function readLocalData(): Promise<string | null> {
  const candidates = [
    path.join(process.cwd(), "data", "retail_sales_dataset.csv"),
    path.join(process.cwd(), "data", "retail_transactions.csv"),
  ];

  for (const candidate of candidates) {
    try {
      return await fs.readFile(candidate, "utf8");
    } catch {
      // Try the next candidate.
    }
  }

  return null;
}

async function loadTransactions(): Promise<RetailTransaction[]> {
  const local = await readLocalData();

  if (local) {
    const normalized = normalizeRows(parseCsv(local));
    if (normalized.length > 0) return normalized;
  }

  try {
    const response = await fetch(REMOTE_DATA_URL, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Retail data source returned ${response.status}`);
    }

    const text = await response.text();
    const normalized = normalizeRows(parseCsv(text));

    if (normalized.length === 0) {
      throw new Error("Retail data source contained no usable transactions");
    }

    return normalized;
  } catch (error) {
    console.warn("Remote retail dataset unavailable:", error);
    return createFallbackTransactions();
  }
}

function createFallbackTransactions(): RetailTransaction[] {
  // Deterministic fallback so the demo never depends on random numbers.
  // This is explicitly labeled as synthetic fallback data by the API.
  const products = [
    ["Wireless Headphones", "Electronics", 2499],
    ["USB-C Hub", "Electronics", 1499],
    ["Cotton T-Shirt", "Clothing", 799],
    ["Face Wash", "Beauty", 399],
    ["Running Shoes", "Clothing", 3299],
    ["Backpack", "Accessories", 1799],
  ] as const;

  const rows: RetailTransaction[] = [];
  const start = new Date("2025-01-01T00:00:00Z");

  for (let day = 0; day < 120; day += 1) {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + day);

    products.forEach(([product, category, price], productIndex) => {
      const weekday = date.getUTCDay();
      const seasonal = weekday === 0 || weekday === 6 ? 1.25 : 1;
      const trend = 1 + day / 700;
      const quantity = Math.max(
        1,
        Math.round((4 + ((day * 7 + productIndex * 11) % 9)) * seasonal * trend)
      );

      rows.push({
        id: `DEMO-${day + 1}-${productIndex + 1}`,
        date: date.toISOString().slice(0, 10),
        product,
        category,
        quantity,
        unitPrice: price,
        revenue: quantity * price,
        region: "Demo",
      });
    });
  }

  qualitySnapshot = {
    rawRecords: rows.length,
    validRecords: rows.length,
    rejectedRecords: 0,
    duplicateIds: 0,
    missingDate: 0,
    invalidQuantity: 0,
    invalidRevenue: 0,
  };

  return rows;
}

export async function getRetailTransactions(): Promise<RetailTransaction[]> {
  if (!cachedTransactions) {
    cachedTransactions = loadTransactions();
  }
  return cachedTransactions;
}

export function getDataSource(transactions: RetailTransaction[]) {
  const hasDemo = transactions.some((row) => row.id.startsWith("DEMO-"));
  const mode = hasDemo ? "bundled-demo" : "public-retail-transactions";

  return {
    mode,
    label: hasDemo
      ? "Bundled deterministic demo dataset"
      : "Public retail transaction dataset",
    transactionCount: transactions.length,
    dateFrom: transactions[0]?.date ?? null,
    dateTo: transactions[transactions.length - 1]?.date ?? null,
    currency: RETAIL_CURRENCY,
    quality: qualitySnapshot,
    note: hasDemo
      ? "Using the bundled deterministic demo dataset for reliable offline presentation. It is modeled demo data, not observed live retail data."
      : "Observed public transaction data. On-hand inventory is modeled separately because the source does not provide live stock balances.",
  };
}
