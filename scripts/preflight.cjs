const fs = require("fs");
const path = require("path");

const root = process.cwd();
const required = [
  "app/dashboard/page.tsx",
  "app/api/health/route.ts",
  "app/api/data/generate/route.ts",
  "app/api/data/forecast/route.ts",
  "app/api/inventory/calculate/route.ts",
  "data/retail_transactions.csv",
];

for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) {
    throw new Error(`Missing required file: ${file}`);
  }
}

const csv = fs.readFileSync(path.join(root, "data/retail_transactions.csv"), "utf8").trim();
const lines = csv.split(/\r?\n/);
if (lines.length < 100) throw new Error("Demo dataset is unexpectedly small.");

const header = lines[0].split(",");
const requiredColumns = ["Transaction ID", "Date", "Product", "Category", "Quantity", "UnitPrice", "Total Amount", "Region"];
for (const column of requiredColumns) {
  if (!header.includes(column)) throw new Error(`Missing CSV column: ${column}`);
}

const ids = new Set();
let invalid = 0;
for (const line of lines.slice(1)) {
  const cells = line.split(",");
  const row = Object.fromEntries(header.map((h, i) => [h, cells[i] ?? ""]));
  if (!row["Transaction ID"] || !row["Date"] || !row["Product"] ||
      Number(row["Quantity"]) <= 0 || Number(row["UnitPrice"]) <= 0 ||
      Number(row["Total Amount"]) <= 0) invalid += 1;
  if (ids.has(row["Transaction ID"])) invalid += 1;
  ids.add(row["Transaction ID"]);
}

if (invalid) throw new Error(`Demo dataset validation found ${invalid} invalid/duplicate rows.`);

const dashboard = fs.readFileSync(path.join(root, "app/dashboard/page.tsx"), "utf8");
const requiredAnchors = ["overview", "intelligence", "scenario", "forecast", "data-quality", "inventory"];
for (const anchor of requiredAnchors) {
  if (!dashboard.includes(`id="${anchor}"`)) {
    throw new Error(`Dashboard anchor missing: #${anchor}`);
  }
}

console.log(`RetailFlow preflight passed: ${ids.size} unique demo transactions; all required dashboard anchors and files present.`);
