# RetailFlow V2.1 — Five-Pass Hackathon QA

Date: 2026-08-09

## Pass 1 — Repository & packaging
- Verified the ZIP contains the Next.js app, APIs, dashboard components, bundled demo data, deployment config, and judge documentation.
- Added a deterministic preflight script.
- Confirmed required project files exist.

## Pass 2 — Navigation & UX integrity
- Verified dashboard anchors: Overview, Risk & Actions, Scenario, Forecast, Data Quality, Inventory.
- Fixed the Scenario navigation target.
- Removed duplicate `id` attributes from nested dashboard sections.
- Removed the broken Pricing FAQ anchor and replaced misleading trial language with a prototype disclosure.

## Pass 3 — Data integrity
- Bundled 720 deterministic demo transactions.
- Verified required CSV columns.
- Verified positive quantity, unit price, and revenue.
- Verified unique transaction IDs.
- Verified demo date range is 2025-01-01 through 2025-04-30.
- Demo data is explicitly labeled as modeled demo data, not observed live retail data.

## Pass 4 — Trust, assumptions & judge defensibility
- Dashboard now distinguishes `BUNDLED DEMO` from `PUBLIC DATA PATH`; it no longer calls bundled demo data a live data path.
- Inventory is clearly described as a planning baseline because public transaction data does not contain live on-hand balances.
- Forecasting remains explainable and backtested.
- Decision Copilot is explainable and rule-driven rather than pretending to be a black-box AI model.

## Pass 5 — Build/runtime validation
- A local `npm install` was attempted in the validation environment.
- The environment's package registry returned HTTP 404 for `@types/node`, so dependencies could not be installed here.
- A global TypeScript compiler was run; its errors were dependency/type-resolution errors caused by the absent project dependencies, not identified application syntax errors.
- Because the actual Next.js dependency tree could not be installed in this environment, a successful production build is NOT claimed.

## Final verdict

The project is stronger and more judge-defensible than V2.0.0. The remaining validation step on the submission machine is:

```bash
npm install
npm run qa
```

If `npm run qa` passes there, use that machine for the final demo and submission archive.
