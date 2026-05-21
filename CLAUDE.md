# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start dev server on :3000
npm run build      # production build (runs type check)
npm run lint       # eslint
npm run seed       # seed MongoDB from mock-data (requires MONGODB_URI in .env.local)
```

No test suite yet. Type-check via `npm run build`.

## Architecture

**Stack:** Next.js 15 App Router · TypeScript strict · Tailwind CSS v3 · shadcn/ui (Radix) · Mongoose · Zustand · Zod

### Data flow

Two modes coexist — the app runs fine without a database:

- `MONGODB_URI` absent → `isDBConfigured()` returns false → all API routes return mock data from `src/lib/mock-data.ts`. No latency, no connection errors.
- `MONGODB_URI` present → routes connect via cached Mongoose client in `src/lib/db.ts` (`global.mongooseConn` singleton to survive Next.js hot-reload).

Server components (`/shop`, PDP, etc.) currently import `src/lib/mock-data.ts` **directly** (no fetch round-trip). When wiring to real DB, replace those imports with server-side Mongoose calls.

### Key directories

| Path | Purpose |
|---|---|
| `src/app/` | Next.js App Router — pages and API routes |
| `src/components/ui/` | shadcn-style primitives (button, sheet, dialog, badge, skeleton…) |
| `src/components/layout/` | Navbar, Footer |
| `src/components/product/` | ProductCard, ShopFilters, AddToCart, SizeGuideButton |
| `src/components/cart/` | CartDrawer (sheet) |
| `src/components/ai/` | AIAssistant (floating widget), StylistChat (full page) |
| `src/lib/` | utils, db, validators (Zod), mock-data |
| `src/lib/stores/` | Zustand cart store — persisted to localStorage as `ecomerce-cart` |
| `src/models/` | Mongoose schemas: Product, User, Order, Event, ChatSession |
| `scripts/` | `seed.ts` — wipes + repopulates Product collection |

### Cart

Zustand + `persist` middleware. Cart item keyed by `(productId, color)` pair. `CartDrawer` opens automatically on `add()`. Navbar reads `count()` for badge. No server state — cart lives in localStorage until Phase 4 checkout.

### AI surfaces (mocked)

All four AI features (`/stylist`, `/search/visual`, `SizeGuideButton`, `/admin/ai`) have full UI and mocked responses with simulated latency. Real implementation goes in `src/app/api/ai/` using Vercel AI SDK streaming. Phase 5 plan: OpenAI `text-embedding-3-small` for text, CLIP for images, MongoDB Atlas Vector Search on `Product.embedding` / `Product.imageEmbedding`.

### Validation

All API route inputs validated with Zod schemas in `src/lib/validators.ts`. Add new schemas there, not inline.

### Adding UI components

Radix primitives are already installed. Follow the pattern in `src/components/ui/` (forwardRef, `cn()` for classnames, CVA for variants). `cn()` is `clsx` + `tailwind-merge` from `src/lib/utils.ts`.

### Planned phases not yet built

- **Phase 3** — NextAuth v5 + Mongoose adapter (Google OAuth + email magic link via Resend). Middleware at `middleware.ts` will protect `/account/*`, `/admin/*`, `/checkout`.
- **Phase 4** — Stripe Checkout Sessions + webhook (`/api/webhooks/stripe`) + Resend transactional email.
- **Phase 5** — Real AI: `streamText` (Vercel AI SDK), product embeddings, Atlas Vector Search, CLIP visual search.
- **Phase 6** — Analytics: `Event` model + `useTrack()` hook + admin charts.

### Environment variables

See `.env.example` for full list. Only `NEXT_PUBLIC_APP_URL` and `AUTH_SECRET` are required for Phase 1/2 dev. Uncomment `MONGODB_URI` to enable DB mode.
