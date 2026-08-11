# RetailFlow Hackathon Setup

## 1. Install dependencies

```powershell
npm install
```

If Tailwind reports that `@tailwindcss/forms` is missing:

```powershell
npm install -D @tailwindcss/forms
```

## 2. Start

```powershell
npm run dev
```

Open:

`http://localhost:3000/dashboard`

## 3. Data

RetailFlow first tries:

1. `data/retail_sales_dataset.csv`
2. `data/retail_transactions.csv`
3. The public CSV configured by `RETAILFLOW_DATA_URL`
4. Deterministic offline fallback

The default public source is a retail transaction CSV from a public GitHub repository.

For the strongest hackathon demo, download/prepare a CSV you are allowed to use and put it in `data/retail_sales_dataset.csv`. That makes the demo independent of internet availability.

## 4. Data truth

The public sales dataset contains transaction history, not live inventory balances. The dashboard therefore labels stock as a **planning baseline**. Do not call it live inventory unless you connect a real POS/ERP inventory feed.

## 5. Judge demo

Use this order:

1. Show the data-source banner.
2. Show 30-day revenue and product analysis.
3. Open Retail Intelligence.
4. Explain the highest-risk product.
5. Show the forecast and MAE/RMSE/MAPE.
6. Show the reorder decision.
7. Export the reorder plan.

## 6. Judge-safe language

Say:

> "RetailFlow uses observed transaction history for demand analytics and a transparent planning model for replenishment. The public dataset does not expose live warehouse balances, so we clearly separate measured sales from planning assumptions."

Do not say:

> "We have 98% accuracy."

Instead say:

> "We backtest the forecast on a historical holdout and display MAE, RMSE and MAPE."

