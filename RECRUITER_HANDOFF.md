# RetailFlow — Recruiter / Technical Reviewer Brief

## One-line description

RetailFlow is an explainable retail decision-support prototype that converts transaction history into demand forecasts, inventory-risk signals, scenario analysis, and replenishment recommendations.

## Engineering highlights

- Next.js + TypeScript application architecture
- API routes for data, health, forecast, and inventory calculations
- Deterministic data normalization and quality checks
- Trend + weekly-seasonality forecasting
- Historical holdout validation using MAE, RMSE, and MAPE
- Single-source replenishment logic for baseline and scenarios
- Explicit separation of observed data and planning assumptions
- Graceful network fallback for demo reliability
- CSV export for operational handoff

## Honest limitation

The public transaction dataset does not contain live on-hand inventory. RetailFlow therefore uses a clearly labeled planning-stock baseline. A production version would replace that assumption with ERP/WMS/POS inventory feeds.

## Strongest product flow

Observed transactions → forecast → risk explanation → +20% demand scenario → recommended replenishment action.
