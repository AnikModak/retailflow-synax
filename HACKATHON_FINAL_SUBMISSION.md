# RetailFlow — Hackathon Final Submission

## One-line pitch
RetailFlow turns retail transactions into explainable forecasts, risk priorities, replenishment plans, and demand stress tests.

## 3-minute demo
1. Open `/dashboard`.
2. Click **Judge Mode** and deliver the 30-second story.
3. Close it and point to **Risk & Actions**.
4. Open the highest-risk product and explain the Decision Copilot.
5. Scroll to **Scenario intelligence**.
6. Select the highest-risk product and click **+20%**.
7. Show risk movement, days of cover, recommended order, and the factor breakdown.
8. Scroll to **Forecast** and show model metrics plus the baseline comparison.
9. Finish on **Data Quality** and explicitly state observed vs modeled fields.

## What is real vs modeled?
Observed: transaction date, product, category, quantity, unit price, revenue, region in the bundled demo dataset.

Modeled: planning stock, risk score, reorder point, target stock, reorder quantity, business exposure estimate.

## Judge-safe answer: Where is the AI?
The prototype uses an explainable decision engine rather than claiming a black-box model is smarter than it is. Forecasting uses trend + weekly seasonality with historical backtesting; the Decision Copilot converts measured signals into an auditable recommendation. This is deliberately deterministic for a reliable live demo. A production deployment can replace the explanation layer with an approved LLM while keeping the numerical decision engine deterministic.

## Judge-safe answer: Why not Excel?
Excel can calculate the numbers, but RetailFlow connects the workflow: data quality → forecast → risk → scenario simulation → recommended action → explanation, in one interactive interface.

## Judge-safe answer: Can you productionize it?
Yes. The prototype already separates ingestion, forecasting, inventory logic and UI. In production, POS/ERP connectors would replace the bundled demo CSV, inventory balances would become observed inputs, authentication/authorization would be added, and model monitoring would track forecast drift and business outcomes.

## Reliability
The demo includes a local dataset and deterministic fallback so the presentation does not depend on network access.
