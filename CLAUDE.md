# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start dev server (Vite, hot reload)
npm run build      # tsc -b && vite build (type-check + bundle)
npm run lint       # oxlint (React hooks + TypeScript rules)
npm run preview    # serve the dist/ build locally

docker compose up --build   # production build served via nginx on port 3000
docker compose down
```

There is no test suite. `npm run build` is the primary correctness gate — it runs `tsc -b` with `noUnusedLocals` and `noUnusedParameters` enforced, so unused imports/variables are compile errors.

## Architecture

This is an APDCL (Assam Power Distribution Company) energy audit dashboard. The core concept is a **6-level drill-down hierarchy** through the electrical distribution network, each level rendered as a distinct chart type:

```
State          → Circle Performance Quadrant  (BubbleChart)
Circle         → ESD Quadrant                 (BubbleChart, reused)
ESD            → Substation energy flow       (SankeyChart)
Substation     → Feeder performance           (FeederBarChart)
Feeder         → DTR geo-heatmap              (DTRGeoMap — Leaflet + D3)
DTR            → Consumer list                (ConsumerTable)
```

Navigation is URL-based via React Router. The full URL pattern is:
```
/circle/:circleId/esd/:esdId/ss/:substationId/feeder/:feederId/dtr/:dtrId
```

Each page component in `src/pages/` follows the same structure: pull params from `useParams`, look up KPI + child data from `src/data/dummy/`, render `<Header>` + `<Breadcrumb>` + `<KPICards>` + the level-specific chart.

### Data layer

All data lives in `src/data/dummy/` — one file per level (`state.ts`, `esds.ts`, `substations.ts`, `feeders.ts`, `dtrs.ts`, `consumers.ts`). Each file exports both the entity array and lookup maps keyed by parent ID (e.g. `substationsByESD`, `kpiByESD`). Only Nagaon Circle → Hojai ESD → Hojai SS #1 → FDR-HJI-01 has full drill-down data; other nodes show a "no data" state. When wiring real DB data, replace these exports — the page components consume them through the same typed interfaces in `src/types/index.ts`.

### Charts (D3)

All charts in `src/components/charts/` use the same pattern:
- Accept data as props, no internal data fetching
- `useEffect` with `svgRef` — clear and redraw on every prop change
- Read container dimensions via `getBoundingClientRect()` (not `clientWidth`/`clientHeight`) for reliable sizing
- Guard at the top of `useEffect` for zero/empty data before touching D3 scales

**SankeyChart** layout note: substation node heights are proportional to `energyBilled` (not `energyInput`) so that `tdLoss + Σ(ss.energyBilled) = esdInput` and the bands fill the draw area exactly.

### Color scale

`src/utils/colorScale.ts` exports two functions with different AT&C loss thresholds:
- `getStateColor` — used at state/circle/ESD/substation/feeder level (bands: <10%, 10–13.5%, 13.5–20%, >20%)
- `getDTRColor` — used on the geo-map (wider bands: <10%, 10–20%, 20–30%, >30%)

### Layout constraint pattern

Every page uses `h-screen flex flex-col` at the root. Chart containers that wrap a D3 SVG or Leaflet map must have `flex flex-col` + `minHeight: 0` — without `minHeight: 0`, flex children don't shrink and charts overflow the viewport.

### Styling

Tailwind CSS v4 via `@tailwindcss/vite` plugin. No `tailwind.config.ts` — configuration is inline via CSS in `src/index.css`. Background colour for all pages is `bg-[#f0ede8]`.
