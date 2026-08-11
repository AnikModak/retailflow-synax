# RetailFlow — Judge Q&A

## 1. What problem do you solve?
Retailers have transaction data but still need to decide which products need attention, when demand may change, and what replenishment action to take. RetailFlow turns transaction history into forecast, risk and action.

## 2. Is this really AI?
The prototype deliberately uses an explainable forecasting approach rather than claiming deep learning without sufficient data. It combines recent trend and weekly seasonality and validates the result against a moving-average baseline. The architecture is ready for retailer-specific ML models when production data is available.

## 3. Where is actual inventory?
The public transaction source does not expose live warehouse balances. The prototype therefore uses a transparent 5-day planning-stock baseline and labels it as such. A production integration would ingest on-hand, reserved and inbound stock from POS/ERP/WMS systems.

## 4. How is risk calculated?
Risk combines demand pressure, coverage pressure and supplier lead-time exposure into a normalized 0–100 priority score. The score is decision support, not a guarantee.

## 5. Why not Excel?
Excel can display the data, but RetailFlow connects the chain: observed demand -> forecast -> risk -> explanation -> scenario stress test -> replenishment action.

## 6. How do you validate the forecast?
We hold out historical observations, generate predictions without using future values, and report MAE, RMSE and MAPE against a simple moving-average baseline.

## 7. What happens if data is unavailable?
The loader first accepts a local CSV, then tries the configured remote source, then uses a deterministic synthetic fallback. The UI clearly labels the degraded mode.

## 8. How would this scale?
The prototype is designed around a normalized transaction layer and server-side analytics. Production would move ingestion and aggregation into a database/warehouse, add caching and process incremental updates rather than re-reading a CSV for every request.

## 9. How do you make money?
A SaaS model can charge by store, transaction volume or advanced forecasting tier. The core value metric is reduced stockout exposure and lower excess inventory.

## 10. What is the limitation?
The prototype's biggest limitation is the absence of live inventory and retailer-specific purchase data. We state that limitation explicitly instead of hiding it.
