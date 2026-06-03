# ATELIER — Implementation Plan

> AI-powered fashion styling platform. Quiet-luxury. Women 20–45.
> Stack: **Next.js 16 (App Router)** · **Tailwind v4** · **shadcn/ui** · **Mongoose/MongoDB** · **Stripe** · **AI SDK (Vercel AI Gateway)**
> See [ARCHITECTURE.md](ARCHITECTURE.md) for route map, flows, and data entities.

Legend: ✅ done · ◻ todo

---

## Business rules (baked in from start)

- Multi-currency: **USD / EUR / GBP**
- **Guest checkout** allowed
- **Discount codes** (% and fixed)
- **Inventory tracking** + low-stock alerts
- Favorites: **products + outfits**
- **VAT** for EU customers
- Roles: **customer / admin**

---

## Phase 0 — Scaffold ✅

- ✅ `create-next-app` — TypeScript, Tailwind, App Router, `src/`, alias `@/*`
- ✅ `shadcn init` + components (button, card, input, sheet, dialog, badge, tabs, select, dropdown, accordion, table, sonner, …)
- ✅ Folder structure: `app/` · `components/` · `components/ui/` · `lib/`
- ✅ `zustand` for client state
- ✅ `next.config.ts` — remote images allowlist (`images.unsplash.com`)

---

## Phase 1 — Frontend: design system + all screens ✅

**Design system**
- ✅ Palette tokens — bg `#0E0C0A`, ivory `#E8DFD0`, gold `#9E8A72` ([globals.css](src/app/globals.css))
- ✅ Fonts — Cormorant Garamond (display) + Jost (UI) ([layout.tsx](src/app/layout.tsx))
- ✅ Utilities — `.eyebrow`, `.display`, film-grain, vignette, underline-reveal, reveal-up
- ✅ Dark = brand identity, near-zero radius

**Data + state (mock, typed to future schemas)**
- ✅ [types.ts](src/lib/types.ts) · [data.ts](src/lib/data.ts) · [currency.ts](src/lib/currency.ts) · [store.ts](src/lib/store.ts)

**Global shell**
- ✅ Header (nav, search, wishlist, account, cart, currency switch)
- ✅ Footer · Cart drawer · AI Stylist FAB · resilient ProductImage

**Screens** (all on mock data)
- ✅ Home · Shop + `[category]` (filters/sort) · Product detail (AI complete-the-look + review summary)
- ✅ AI Stylist Chat · Search · Wishlist (products/outfits)
- ✅ Cart · Checkout (guest, region→currency, discount, VAT) · Success
- ✅ Account (overview, orders, style profile, settings)
- ✅ Admin (dashboard, products + AI description gen, inventory, orders, discounts, customers)
- ✅ Login / Register (email+pw + Google) · About · Shipping/Returns/Privacy

**Verify**
- ✅ `npm run build` green · 40 routes · all 200 · no runtime errors

---

## Phase 2 — Backend + Mongoose ◻

1. **DB connect** — `lib/db.ts` cached Mongoose connection (HMR-safe singleton).
2. **Schemas** (`models/`) — promote [types.ts](src/lib/types.ts):
   - `User` (role, stylePrefs, currency, addresses[], favorites[], savedLooks[], passwordHash)
   - `Product` (slug, title, brand, category, priceUSD, images[], attributes{color,size,occasion}, stock, lowStockThreshold, embedding)
   - `Look` (items[], source ai|editorial, rationale, ownerId?)
   - `Cart` · `Order` (items snapshot, currency, subtotal, vat, shipping, discountCode, total, status)
   - `DiscountCode` (code, type, value, expiry, usageLimit)
   - `Review` (productId, rating, body, aiSummary)
3. **API / server actions**
   - Products: public list/detail + admin CRUD
   - Cart add/update/remove (server-persisted for logged-in; merge guest on login)
   - **Inventory rule**: block add if qty > stock; decrement on paid order; reserve at checkout
   - **Tax + shipping service**: VAT by region, shipping rate, free-ship threshold — server-computed
   - Discount validate + apply
4. **Swap mock reads** in pages/components → DB queries. Keep `data.ts` shape; replace getters.
5. **Seed script** — current 8 products + 3 looks.

**Done when**: products from Mongo, cart persists, orders save, stock/tax/shipping computed server-side.

---

## Phase 3 — Auth module ◻

1. **Auth.js (NextAuth v5)** — Credentials (email+pw) + **Google OAuth**.
2. `bcrypt` password hashing.
3. Flows: register → hash → User; login → JWT session; logout.
4. **Middleware** — protect `/account/*` (auth), `/admin/*` (role=admin).
5. Link cart + orders + favorites to `userId`; guest cart merges on login.
6. Session in server actions for authz.
7. Wire real login/register/settings forms (replace mock toasts).

**Done when**: register/login works, routes role-gated, data tied to user.

---

## Phase 4 — Payments: Stripe + currency + VAT ◻

1. `lib/stripe.ts` SDK.
2. **PaymentIntent** — amount = server-computed total (USD base → presentment currency), incl VAT + shipping − discount. Never trust client total.
3. Stripe Elements on checkout (replace mock card fields).
4. **Webhook** `/api/webhooks/stripe` — verify sig; on `payment_intent.succeeded`: order→`paid`, **decrement stock**, send confirmation. Idempotency keys.
5. Multi-currency: Stripe presentment currencies (USD/EUR/GBP); replace static FX in [currency.ts](src/lib/currency.ts) with live/cached rates.
6. Refund + failure states. Order lifecycle: `pending → paid → fulfilled → shipped → delivered`.

**Done when**: real card payment, webhook updates order + stock, refunds handled.

---

## Phase 5 — AI integration ◻

Vercel AI Gateway via AI SDK (`"provider/model"` strings).

1. **Outfit recommendations / search**
   - Embed products on create/update → MongoDB Atlas Vector Search
   - Semantic search endpoint (replace [search](src/app/(shop)/search/page.tsx) substring match)
   - "Complete the look" + "related" via vector similarity
2. **AI Stylist chat** — `useChat` streaming; tools: search products, lookup order, scoped to user; honour `stylePrefs`. Replace keyword mock in [stylist-chat.tsx](src/components/stylist-chat.tsx).
3. **AI product descriptions** — admin generator → real model call (replace mock in [admin/products](src/app/admin/products/page.tsx)).
4. **Review summaries** — summarize ratings/pros-cons → `Review.aiSummary` (batch/cron).
5. **Personalized suggestions** — home + account recs from `stylePrefs` + history.
6. **Visual search / look generation** — image upload → embedding / image model.

**Done when**: semantic search relevant, chatbot composes real looks, admin generates copy, reviews summarized, recs personalized.

---

## Phase 6 — Polish + deploy ◻

1. Zod validation on all inputs; error boundaries; loading/skeleton states.
2. Image upload — **Vercel Blob**.
3. SEO — metadata, sitemap, structured data (Product schema).
4. Rate-limit auth + AI routes; Vercel BotID on sensitive forms.
5. Deploy — Vercel + MongoDB Atlas + Stripe live keys + env vars (`vercel env`).
6. Test — stock race conditions, tax/shipping/VAT edges, webhook replay, currency rounding.

---

## Build order + dependencies

```
P0 Scaffold ✅ ─► P1 Frontend ✅ ─► P2 Mongoose ─► P3 Auth ─► P4 Stripe ─► P5 AI ─► P6 Deploy
```

- P3 Auth before P4 Stripe — orders need users (guest still allowed).
- P5 AI needs P2 products in DB (embeddings).
- P1 frontend standalone on mocks; P2 rewires reads with same shape.

## Open decisions

- **Brand name** — "ATELIER" placeholder; one constant to swap.
- AI provider/model per feature (gateway makes swappable).
- Live FX source for currency.
