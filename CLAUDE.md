# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev       # start dev server (http://localhost:3000)
npm run build     # production build
npm run lint      # eslint
npx tsc --noEmit  # type-check only
```

No test suite configured yet. Verify changes with `npx tsc --noEmit` + `npm run build`.

## Stack

- **Next.js 16** App Router — read `node_modules/next/dist/docs/` before writing route handlers or middleware; APIs differ from Next.js 13–15.
- **Tailwind v4** — config is CSS-only (`globals.css @theme inline`), no `tailwind.config.*`. Add tokens there, not in a JS config.
- **shadcn/ui** (Nova preset, Radix base) — add components with `npx shadcn@latest add <name>`.
- **Mongoose + MongoDB** — in-memory via `mongodb-memory-server` when `MONGODB_URI` is unset; Atlas when set.
- **Auth.js v5 (next-auth@beta)** — credentials + Google OAuth. Session carries `id` and `role` via JWT callbacks in `src/lib/auth.ts`.
- **Stripe** — falls back to mock when `STRIPE_SECRET_KEY` absent. Never trust client totals; always compute server-side in `/api/checkout`.
- **Vercel AI Gateway** — falls back to canned responses when `AI_GATEWAY_API_KEY` absent. Use `"provider/model"` strings, not provider-specific SDK packages.
- **Zustand** — client state (cart, wishlist, currency) with `localStorage` persistence via `persist` middleware. Guard reads with `useHydrated()` to avoid SSR mismatch.

## Architecture

### Route groups

```
app/
  (shop)/        # public store — SiteHeader + SiteFooter + CartDrawer + StylistFab
  (auth)/        # login/register — split editorial layout, no shell
  account/       # customer dashboard — sidebar, protected by middleware
  admin/         # admin — separate chrome, requires role=admin
  api/           # route handlers (see below)
```

Middleware (`src/middleware.ts`) guards `/account/*` (auth) and `/admin/*` (admin role). Uses `auth()` from Auth.js v5 as the middleware wrapper — do not rewrap it.

### Data flow

Mock catalog lives in `src/lib/data.ts` (typed to mirror Mongoose schemas). Pages currently SSG on this data. The DB is the source of truth for orders, users, and discount codes.

Seeding is **idempotent** — `src/lib/seed.ts` runs on first API call if Product collection is empty. It imports from `data.ts`, so keep those in sync when adding products.

### API routes

| Route | Purpose |
|---|---|
| `POST /api/auth/register` | Create user (bcrypt hash) |
| `POST /api/checkout` | Server-computed PaymentIntent or mock |
| `POST /api/orders` | Create order, decrement stock, consume discount |
| `POST /api/discount` | Validate + compute discount amount |
| `POST /api/shipping` | VAT + shipping calc |
| `GET /api/products` | List (supports `?category=` `?q=`) |
| `POST /api/ai/chat` | Stylist chat (AI Gateway or mock) |
| `POST /api/ai/describe` | Generate product description |
| `POST /api/webhooks/stripe` | Mark order paid on `payment_intent.succeeded` |

### Key lib files

- `src/lib/types.ts` — shared domain types (`Product`, `Look`, `CartLine`, `Currency`).
- `src/lib/currency.ts` — `convert()`, `formatPrice()`, `formatAmount()`, `vatFor()`. EUR = 21% VAT. Never compute display currency on the server without going through these.
- `src/lib/shipping.ts` — `calcOrder()` is the single source of truth for subtotal → VAT → shipping → total. Called by both `/api/checkout` and `/api/orders`.
- `src/lib/store.ts` — Zustand store. Cart lines reference product IDs only; resolve via `getProductById()` at render time.

### Design system

Tokens in `src/app/globals.css` under `:root`. Key values:

| Token | Value |
|---|---|
| `--background` | `#0E0C0A` |
| `--ivory` / `--foreground` | `#E8DFD0` |
| `--gold` / `--primary` | `#9E8A72` |

Display font: **Raleway** (weight 200–400, CSS var `--font-raleway`). UI font: **Jost** (`--font-jost`). Both loaded via `next/font/google` in `layout.tsx`.

Utility classes to use (not re-create):
- `.eyebrow` — tracked uppercase gold label
- `.display` — Raleway 200, loose tracking, for hero headings
- `.link-underline` — animated underline on hover
- `.reveal-up` / `.fade-in` — entry animations

### Env vars

See `.env.example`. All external services degrade gracefully when keys are absent — the app runs fully on mock/in-memory defaults locally.
