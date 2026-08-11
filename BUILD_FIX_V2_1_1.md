# BUILD FIX — V2.1.1

## Fix applied
The Tailwind config uses `@tailwindcss/forms`, but the dependency was missing from `package.json`.
That caused:

`Error: Cannot find module '@tailwindcss/forms'`

The dependency is now included as `@tailwindcss/forms ^0.5.10`.

`next-themes` is also listed under `dependencies` because it is imported by runtime application code.

## Run on Windows PowerShell

```powershell
npm install
npm run preflight
npm run qa
npm run dev
```

Then open:

`http://localhost:3000/dashboard`

## Expected preflight result

`RetailFlow preflight passed: 720 unique demo transactions; all required dashboard anchors and files present.`

The Next.js "outdated" notice is a warning, not the cause of the build failure shown in the screenshot.
