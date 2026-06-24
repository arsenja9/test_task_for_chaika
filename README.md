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

## App Router flow

- `/` - server-rendered room list driven by URL `searchParams`
- `/rooms/[roomId]` - dynamic segment with `generateStaticParams`, dynamic metadata, `loading.tsx` and `not-found.tsx`
- `/checkout` - server-rendered handoff that restores the search from the URL and recalculates the selected room price

Navigation uses `next/link`, so transitions between the list and room details stay inside the App Router without a full page reload.
