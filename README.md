# The Mira - Travel Room Selection

A responsive hotel room search and booking flow implemented as a Next.js test assignment. The application covers
availability search, shareable URL state, room details, a checkout handoff, and a safe mock-payment interaction without a
backend or real payment provider.

## Implemented features

### Availability search

- Check-in and check-out selection.
- Room, adult, and child counters.
- Required age selection for every child.
- Automatic date search after a valid range is selected, with a short debounce.
- Guest changes are applied explicitly with `Done` to avoid a request after every counter click.
- Pending and dirty states make it clear when displayed results are outdated or being refreshed.
- Result cards and booking actions are disabled while search parameters are not yet applied.

### Validation rules

- A stay can start today or be booked up to one year in advance.
- Maximum stay length is 30 nights.
- Check-out must be later than check-in.
- At least one room and one adult are required.
- Every room must have at least one adult.
- Child ages must be integers from 0 to 17.
- Invalid values are rejected before availability navigation or reservation.

Validation is shared between client and server flows through a single Zod schema.

### URL-driven state

The applied search is serialized into query parameters:

```text
/?checkIn=2026-06-30&checkOut=2026-07-03&rooms=1&adults=2&childAges=4,11
```

Opening or sharing the URL restores the same dates, guest composition, availability results, and calculated prices.
Search updates use `router.replace` so incremental form changes do not pollute browser history.

### Room availability and pricing

- Typed mock room inventory.
- Capacity and room-inventory filtering.
- Total price calculation for the complete stay and selected number of rooms.
- Cancellation policy represented as a discriminated union.
- Nullable meal plans and optional room properties.
- Cancellation, meal, amenities, capacity, room size, beds, and remaining inventory are displayed.

### Room details

- Dedicated dynamic route for every room.
- Search parameters are preserved when navigating between the list and room details.
- Responsive room gallery, amenities, cancellation details, and sticky booking summary.
- Unavailable rooms cannot proceed to checkout.

### Checkout and mock payment

- The checkout route restores the booking from the URL.
- Room availability and total price are recalculated on the server instead of trusting query-string price values.
- Responsive booking summary.
- Mock cardholder, card number, expiry, and CVC fields.
- Local processing and success states.
- No payment data is stored, transmitted, or charged.

### UI and accessibility

- Responsive desktop and mobile layouts.
- Semantic headings, labels, lists, definition lists, and status announcements.
- Keyboard-accessible native form controls.
- Visible disabled, invalid, pending, and success states.
- Centralized UI copy through a typed dictionary instead of strings distributed across components.
- Reusable atomic UI primitives for buttons, links, counters, and field shells.

## User flow

```text
Room search (/)
  -> Room details (/rooms/[roomId])
    -> Checkout handoff (/checkout)
      -> Mock payment success
```

## Tech stack

| Technology     | Purpose                                                                             |
| -------------- | ----------------------------------------------------------------------------------- |
| Next.js 16     | App Router, Server Components, routing, metadata, image optimization, and Turbopack |
| React 19       | Client components, local state, transitions, and interactive forms                  |
| TypeScript 5.9 | Strict domain, component, route, and form types                                     |
| Tailwind CSS 4 | Responsive styling and design tokens                                                |
| Zod 4          | Shared runtime validation and type inference                                        |
| Lucide React   | Accessible interface icons                                                          |
| pnpm 11        | Dependency management and scripts                                                   |
| ESLint 9       | Static code-quality checks with the Next.js configuration                           |
| Prettier 3     | Consistent formatting across the repository                                         |

## Architecture approach

The project uses a pragmatic Feature-Sliced Design structure combined with small atomic UI components.

```text
src/
├── app/                    # App Router routes and server-side composition
│   ├── page.tsx            # Availability results
│   ├── rooms/[roomId]/     # Dynamic room route, loading and not-found states
│   └── checkout/           # Server-validated checkout handoff
├── widgets/                # Large page sections
│   ├── room-list/
│   └── room-details/
├── features/               # User actions and isolated business interactions
│   ├── search-rooms/
│   ├── view-room/
│   ├── reserve-room/
│   └── mock-payment/
├── entities/               # Search and room domain models
│   ├── search/
│   └── room/
└── shared/
    ├── ui/                 # Atomic UI primitives
    └── lib/                # Dates, i18n, and common utilities
```

Each FSD slice exposes a small public API through `index.ts`. Route files focus on loading and composing data, while
interactive behavior stays inside feature-level client components.

## App Router usage

### Server Components

- `/` parses URL parameters and calculates available rooms on the server.
- `/rooms/[roomId]` resolves a typed dynamic segment and composes room details.
- `/checkout` restores the selected search and recalculates booking data.
- Mock room data and pricing logic are not shipped as client-side state management.

### Client Components

- `SearchForm` manages draft search input, pending transitions, and URL updates.
- `GuestPicker` manages interactive counters and child ages.
- `PaymentForm` implements the local mock-payment state machine.

### App Router conventions demonstrated

- Async `params` and `searchParams`.
- Dynamic `[roomId]` route segment.
- `generateStaticParams`.
- Dynamic `generateMetadata`.
- Route-level `loading.tsx`.
- Route-level `not-found.tsx` and `notFound()`.
- Client navigation with `next/link`.

## TypeScript decisions

- `strict` mode is enabled.
- No `any` is used.
- Search, guest, room, price, and route-query data have explicit types.
- Cancellation policies use a discriminated union:

```ts
type CancellationPolicy = { type: 'non-refundable' } | { type: 'refundable'; refundableUntilDaysBefore: number };
```

- Optional values are used for properties that may be absent, such as `featured?: boolean`.
- Nullable values model explicit absence, such as `mealPlan: 'breakfast' | null`.
- Zod validates untrusted URL and form input at runtime.

## Local development

### Requirements

- Node.js 20.9 or newer.
- pnpm 11.

### Installation

```bash
pnpm install
```

### Development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
pnpm build
pnpm start
```

## Quality commands

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm format
```

## Scope and trade-offs

- Availability data is mocked; no backend or database is required by the assignment.
- The payment form is a visual and state-management demonstration only.
- No real payment SDK, authentication, persistence, analytics, or booking API is connected.
- The centralized dictionary currently contains English copy but is ready to be replaced by a full i18n provider.
- Native date inputs keep the implementation accessible and compact; a production travel product would normally use a
  richer availability calendar.

## AI-assisted development

OpenAI Codex was used as an AI-assisted developer tool during this assignment to speed up the development process and improve project setup quality.

It was used for:

initial project scaffolding and architecture suggestions;
faster setup of the project structure, dependencies, and configuration;
implementation and iterative refactoring assistance;
debugging layout, interaction, and TypeScript-related issues;
local browser-based visual checks;
code review support and suggestions for improving code quality;
TypeScript, ESLint, and Prettier verification.

AI assistance was used only as a development support tool and is not part of the application runtime. All generated or suggested changes were reviewed manually, checked against the assignment requirements, and verified using the project’s static-analysis and formatting commands.