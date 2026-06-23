# Travel room selection

A room-selection flow built with Next.js App Router, TypeScript, Tailwind CSS, Zod and a lightweight FSD structure.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. Search state is encoded in the URL, so any valid result can be shared or restored.

## Architecture

- `app` - routing and server composition
- `widgets` - page-level UI sections
- `features` - search and reservation interactions
- `entities` - room and search domain models
- `shared/ui` - atomic reusable UI primitives
- `shared/lib` - dates, i18n and generic helpers
