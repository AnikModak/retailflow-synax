# RetailFlow V3 — Hackathon Demo Script

## Judge-facing product statement
RetailFlow converts historical retail transactions into demand forecasts, inventory risk scores, replenishment recommendations, and scenario-based decisions.

## 3-minute demo

1. Open `/dashboard`.
2. Point to the data-source banner:
   - Public transaction dataset
   - Transaction count and date coverage
   - Planning inventory is explicitly labeled as a modeled baseline.
3. Show KPI cards:
   - Revenue
   - Average daily revenue
   - Products analyzed
   - Reorder attention
4. Open Retail Intelligence:
   - Highest-risk product
   - Days of cover vs supplier lead time
   - Risk factors
   - Recommended order
5. Open What-if Demand Scenario:
   - Select a product
   - Click +20%
   - Explain risk movement and recommended order.
6. Show Business Impact:
   - Estimated value associated with high-risk orders
   - Products at risk
   - Recommended units
7. Show Demand Forecast:
   - Observed vs forecast
   - MAE / RMSE / MAPE
   - Comparison against a 7-day moving-average baseline.
8. Open `/architecture` if the judge asks how the system works.

## Important honesty rule
The public transaction source does not contain live warehouse balances. RetailFlow therefore labels its stock as a planning baseline. In a production deployment, the same inventory engine would consume POS/ERP on-hand stock and supplier data.

## Strong closing line
"RetailFlow doesn't just tell retailers what happened. It predicts what is likely to happen, explains the risk, and tells them what to do next."


## Final polish notes

- Currency is shown as USD because the current source transaction dataset is treated as USD. Do not relabel it as INR without a documented conversion.
- The dashboard distinguishes observed transaction data from modeled planning inventory.
- The scenario simulator uses the same risk framework as the inventory engine and shows why the risk changes.
- Use the sticky dashboard navigation to move quickly during the live demo.
