# RetailFlow Hackathon Data & Intelligence Upgrade

## What changed

1. Removed random sales generation from the main analytics API.
2. Added a public transaction-data loader with a local CSV override.
3. Added deterministic offline fallback data.
4. Added transparent data-source metadata.
5. Added a trend + weekly-seasonality forecast model.
6. Added rolling historical backtesting with MAE, RMSE and MAPE.
7. Added demand-driven inventory planning.
8. Added stockout-risk scoring and reorder recommendations.
9. Added an explainable Retail Intelligence decision panel.
10. Added working CSV exports.
11. Removed unsupported marketing claims from the landing page.

## What to tell judges

The public transaction dataset provides sales history. It does not provide live on-hand inventory. Therefore the prototype uses a clearly labeled planning-stock baseline for replenishment logic.

For a real deployment, connect POS/ERP inventory balances and supplier lead times to replace the planning inputs.

## Recommended demo story

Data → Forecast → Risk → Recommendation → Action

Do not claim a 98% forecast accuracy. Use the displayed backtest metrics and explain that MAE/RMSE/MAPE are measured on a historical holdout.
