# Analytics Tool — Web Dashboard

A Next.js App Router dashboard for exploring analysis outputs from the companion [Analytics Tool API](https://github.com/suman1406/AnalyticsTool_server).

## Features and implementation

- Login and registration views with a client authentication context.
- Dashboard, analysis, trends, demographics and advanced analysis routes under `app/(dashboard)/`.
- Reusable UI, navigation, chart and loading components under `components/`.
- Next.js, React, TypeScript, Tailwind CSS, Radix/shadcn-style UI and Recharts.

## Run locally

```bash
npm install
npm run dev
```

Start the companion Express/MongoDB backend separately, configure the API connection according to the current API calls and client authentication provider, and use authorized or synthetic dataset records. Open the URL printed by Next.js.

```bash
npm run build
npm run lint
```

## Project boundaries

This repository implements the presentation and interaction layer; analysis and dataset persistence belong to the server repository. API availability, authentication behaviour, chart output and data licensing must be confirmed with an appropriately configured backend. No live deployment uptime or evaluated analytics accuracy is claimed here.
