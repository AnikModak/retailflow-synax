# RetailFlow V6 — Final Competition Edition

This release is the competition-lock build. It focuses on correctness, consistency, reliability, and recruiter-grade presentation rather than feature creep.

## Fixed

- Restored the missing `useEffect` import in the dashboard header.
- Forecast validation now uses a real holdout whenever enough daily observations exist; it no longer reports a misleading 0-day backtest for sparse-but-usable history.
- Baseline and scenario replenishment now use the same inventory engine.
- Inventory portfolio metrics are calculated across the full product set; the UI queue shows only the highest-priority products.
- Business Impact now consumes the same portfolio summary as the inventory engine, preventing contradictory counts and quantities.
- KPI cards use compact currency formatting to avoid clipping.
- Removed the misleading "baseline comparison unavailable" message from non-comparison KPI cards.
- Inventory navigation has a single valid anchor.
- Planning-stock assumption is consistently documented as a 5-day planning baseline.
- Fallback mode is visibly distinguished from public-data mode.
- Forecast comparison changes color depending on whether the model is better or worse than the baseline.
- Added a Windows script to download and pin the competition dataset locally for offline demos.
- Added final QA and recruiter handoff documentation.

## Final pre-demo commands

```powershell
npm install
npm run prepare:data
npm run qa
npm run dev
```

If the dataset has already been downloaded, `prepare:data` can be skipped.

## Demo rule

Use the local dataset during the live presentation. Do not rely on the public network during the demo.

## Honest positioning

RetailFlow is an explainable decision-support prototype. Transaction history is observed data; inventory is a planning model because the public source does not provide live on-hand balances. Forecast metrics are historical validation metrics, not guaranteed future accuracy.


## V2.1.3 build fix
- Replaced invalid Tailwind `clip-path-inset` @apply utility in `.sr-only` with standard CSS `clip` and `clip-path` declarations.
- This fixes the production build error reported by Next.js/PostCSS.
