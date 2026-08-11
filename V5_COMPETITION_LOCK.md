# RetailFlow V5 — Competition Lock

This is the final engineering pass for the hackathon prototype.

## What is locked

- Real public transaction ingestion with local CSV support first, remote source second, deterministic fallback third.
- Transparent data-source banner.
- Data-quality diagnostics: raw, valid, rejected, duplicate IDs, bad dates and bad numeric values.
- Demand forecasting with trend + weekly seasonality.
- Historical holdout backtesting with MAE, RMSE and MAPE.
- Honest model-vs-baseline comparison that can say better or worse.
- Inventory risk engine with one shared replenishment formula.
- Explicit 5-day planning-stock baseline instead of invented live inventory.
- Explainable risk factors.
- Demand scenario simulator at 0/10/20/30% uplift.
- Business-impact estimates clearly labeled as estimates.
- CSV exports.
- Health endpoint.
- Architecture page with production path, security boundary and human-in-the-loop explanation.
- Responsive navigation anchors.
- No fake user counts, fake savings, fake certifications or fake forecast accuracy claims.

## What is intentionally NOT claimed

- Live warehouse inventory.
- Guaranteed forecast accuracy.
- Automatic purchase orders.
- Enterprise compliance certification.
- Production-grade authentication/RBAC.
- Realized financial savings.

## Final live-demo requirement

For the strongest offline demo, place the exact transaction CSV you want to present at:

`data/retail_transactions.csv`

Then run:

```powershell
npm install
npm run type-check
npm run build
npm run dev
```

Open:

- `/` — product story
- `/dashboard` — judge demo
- `/architecture` — technical explanation

If the local CSV is not present, the application can use the configured public source. If that source is unavailable, the app clearly labels the deterministic fallback.
