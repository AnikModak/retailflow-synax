# RetailFlow 2.1.2 Build Fix

This release fixes two issues found during local Windows validation:

1. Added `@tailwindcss/forms` to runtime dependencies because `tailwind.config.ts` loads that plugin.
2. Fixed the DashboardHeader TypeScript union mismatch: `systemStatus` is `healthy | demo | error`, so the UI no longer compares it against the nonexistent `degraded` state.

Validation performed on the source tree:
- package/config dependency consistency: PASS
- DashboardHeader TypeScript-state consistency: PASS
- Tailwind plugin reference: PASS
- preflight script present: PASS
- required project assets present: PASS

On Windows, run:

```powershell
npm install
npm run preflight
npm run qa
npm run dev
```

Do not use `npm audit fix --force` as a first step; it can introduce breaking dependency upgrades. Review `npm audit` separately after the build is green.
