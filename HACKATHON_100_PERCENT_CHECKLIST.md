# RetailFlow — Competition Lock Checklist

This checklist is the final gate before submission. It does not claim a guaranteed prize; it is designed to remove avoidable technical, credibility, demo and presentation weaknesses.

## Product
- [x] Clear problem: retail data -> decision support
- [x] Forecasting
- [x] Risk scoring
- [x] Explainable risk factors
- [x] Scenario simulation
- [x] Reorder recommendation
- [x] Business impact estimates
- [x] Data quality visibility
- [x] CSV exports
- [x] Architecture page

## Credibility
- [x] Public-data source is disclosed
- [x] Inventory is explicitly labeled as a 5-day planning baseline
- [x] Forecast error is shown as MAE/RMSE/MAPE
- [x] Model-vs-baseline result can show better or worse honestly
- [x] No fake user counts or fake savings claims
- [x] Synthetic fallback is explicitly labeled

## Reliability
- [x] Local-first data loader if a CSV is supplied
- [x] Remote fallback
- [x] Deterministic fallback
- [x] Health endpoint: `/api/health`
- [x] No `Math.random()` in analytics calculations

## Final manual test
1. Run `npm install`.
2. Run `npm run type-check`.
3. Run `npm run build`.
4. Run `npm run dev`.
5. Test `/`, `/dashboard`, `/architecture`.
6. Click every dashboard navigation chip.
7. Run Scenario at 0%, 10%, 20%, 30%.
8. Export sales and reorder CSVs.
9. Refresh the dashboard.
10. Temporarily disconnect internet and confirm the fallback banner is honest.
11. Check desktop and mobile widths.
12. Never claim live inventory or guaranteed forecast accuracy.

## Judge-proof answers
- Data source: public retail transactions for the prototype.
- Inventory: modeled planning baseline because the source lacks on-hand stock.
- Forecast: explainable trend + weekly seasonality with historical backtesting.
- Risk: weighted demand pressure, coverage pressure and lead-time exposure.
- Production path: replace planning stock with POS/ERP inventory feeds and train product-level models on retailer-specific history.
