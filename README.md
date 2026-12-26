# Clarity Suite — All-in-One SaaS Product Site & Workspace Dashboard

**Clarity Suite** is a full-featured SaaS marketing site and customer operations workspace built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and shadcn/ui on Base UI. It pairs a high-converting SaaS landing page (`/landing`) with a 30+ screen subscription operations dashboard (`/`, `/analytics`, `/users`, `/tasks`, `/mail`, `/chat`, `/calendar`, `/pricing`, `/settings`, and 3 auth layout variants) backed by a reconciled, deterministic workspace dataset.

![Clarity Suite Preview](./screenshots/preview.png)

![Clarity Suite Landing Page](./screenshots/secondary.png)

## Highlights

- **Unified Marketing Site & Customer Workspace** — Seamless visual language across the SaaS landing page (`/landing`) and live customer operations shell (`/`), sharing one theme system and live customizer.
- **Reconciled Revenue & Retention Analytics** — Monthly recurring revenue (MRR) trend and plan breakdowns, net revenue retention (NRR), cohort retention heatmaps, and 24-hour sign-up telemetry.
- **Customer & Seat Operations** — Faceted user directory with saved views, URL-synced filters (`nuqs`), inline role updates, seat-limit monitoring, bulk actions, and CSV exports.
- **Built-in Workspace Apps** — Interactive Kanban & table backlog (`/tasks`), inbox (`/mail`), team chat (`/chat`), schedule (`/calendar`), notification center, and full settings suite.
- **Live Theme Customizer & Keyboard-First UX** — Light/dark mode (`D`), multiple surface presets, radius/font/layout controls, `⌘K` command palette, and `G` navigation shortcuts.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **UI & Styling:** Tailwind CSS v4, shadcn/ui (`base-nova` on Base UI), Lucide Icons
- **Data & Visualization:** TanStack Query, TanStack Table, Recharts, Zustand, nuqs, Zod

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) for the workspace dashboard, or [http://localhost:3000/landing](http://localhost:3000/landing) for the SaaS product landing page.

To verify a production build locally:

```bash
pnpm build
pnpm start
```

## License & Attribution

Customized from the MIT-licensed [`shadcnstore/shadcn-dashboard-landing-template`](https://github.com/shadcnstore/shadcn-dashboard-landing-template). The original MIT [LICENSE](./LICENSE) file is preserved intact in this repository.
