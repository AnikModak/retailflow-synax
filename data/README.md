# Demo data

`retail_transactions.csv` is a **deterministic synthetic demo dataset** bundled for offline hackathon presentations.

- 720 transactions
- 120 days
- 6 products
- 4 categories
- 1 demo region
- Currency: INR (₹)
- Schema: `Transaction ID, Date, Product, Category, Quantity, UnitPrice, Total Amount, Region`

The application prefers this local file. If it is absent, it can use the configured public dataset URL and finally falls back to an internal deterministic generator.

**Important:** the demo data must not be presented as real observed inventory. Inventory/on-hand values are modeled planning inputs because the transaction dataset does not contain live stock balances.
