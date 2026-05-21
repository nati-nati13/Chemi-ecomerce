# Technical Plan — AI Luxury Bag Store

## Stack

- **Next.js 15** (App Router, Server Actions, RSC)
- **Tailwind CSS v4** + **shadcn/ui** (Radix primitives)
- **MongoDB + Mongoose** (Atlas for prod)
- **TypeScript** strict
- **Zod** for validation everywhere (forms, API, env)
- **Zustand** for client cart/UI state, **TanStack Query** for server cache
- **NextAuth v5 (Auth.js)** — Mongoose adapter
- **Stripe** checkout
- **Resend** + React Email for transactional mail
- **Cloudinary** or **UploadThing** for image hosting
- **OpenAI / Anthropic** for LLM, **CLIP / OpenAI embeddings** for visual + semantic search
- **MongoDB Atlas Vector Search** (or Pinecone) for vector index
- **Vercel** deploy, **Vercel Analytics** + **PostHog** for behavior tracking

---

## Phase 0 — Foundation (1-2 days)

Setup. No features yet.

1. `npx create-next-app@latest` — TS, Tailwind, App Router, ESLint
2. Install shadcn: `npx shadcn@latest init` — neutral base, slate/zinc palette for luxury feel
3. Add core shadcn components: button, card, sheet, dialog, dropdown-menu, input, form, toast, skeleton, badge, separator, tabs, accordion, carousel
4. Folder structure:
   ```
   /src
     /app          (routes)
     /components   (ui + features)
     /lib          (db, auth, ai, utils, validators)
     /models       (mongoose schemas)
     /server       (server actions, services)
     /hooks
     /types
   ```
5. Env scaffolding (`.env.local`, `lib/env.ts` with Zod)
6. ESLint + Prettier + Husky + lint-staged
7. Theme provider (next-themes), dark mode toggle
8. Base layout: typography scale (serif display + clean sans body — e.g., Fraunces + Inter)

---

## Phase 1 — Frontend (UI Shell, Static) (1-2 weeks)

Build full UI with mock JSON. No DB yet. Lets design iterate fast.

### Pages

- `/` — landing: hero, featured collections, editorial blocks, AI assistant CTA
- `/shop` — product grid, filters (category, color, price, occasion), sort
- `/shop/[slug]` — PDP: gallery, variants, size guide trigger, "you may also like" rail
- `/collections/[slug]` — curated
- `/cart` — drawer + page
- `/checkout` — multi-step (address → shipping → payment)
- `/account/*` — orders, profile, addresses (shells)
- `/admin/*` — dashboard, products, orders (shells)
- `/search` + `/search/visual` (visual search upload)

### Components

- `Navbar` (sticky, transparent on hero), mega-menu, search overlay
- `ProductCard`, `ProductGallery` (zoom + thumbnails)
- `Filters` sidebar + mobile sheet
- `CartDrawer` (Zustand)
- `AIAssistant` floating widget (chat shell, no logic yet)
- `VisualSearchModal` (drag-drop upload UI)
- `SizeGuideDrawer` (interactive size selector mock)
- `Footer`, newsletter form

### Design polish

- Microinteractions: framer-motion for product hover, page transitions
- Image: `next/image` + blur placeholder
- Skeletons for all async surfaces
- Empty/error states designed, not stock

**Deliverable:** clickable prototype, all routes navigable, mock data via `/lib/mock-data.ts`.

---

## Phase 2 — Backend + Mongoose (1 week)

### Mongoose models

```
User        — email, name, role(user|admin), addresses[], wishlist[]
Product     — title, slug, description, price, compareAt, images[],
              category, tags[], colors[], dimensions{w,h,d}, capacity,
              occasion[], material, stock, embedding[] (1536-dim),
              imageEmbedding[]
Order       — userId, items[{productId,qty,price}], total, status,
              stripeSessionId, address, createdAt
Cart        — userId | sessionId, items[]
Review      — productId, userId, rating, body
ChatSession — userId, messages[{role,content,createdAt}]
Event       — userId|anon, type(view|add|purchase|search), productId, meta
```

### DB layer

- `lib/db.ts` — cached mongoose connection (hot reload safe)
- Indexes: `slug` unique, `tags`, text index on `title+description`, vector index on `embedding`
- Seed script: `scripts/seed.ts` — load mock catalog

### API surface (Server Actions + Route Handlers)

- `app/api/products/route.ts` — GET list w/ filters, pagination
- `app/api/products/[slug]/route.ts` — GET one
- `app/api/cart/route.ts` — POST/PATCH/DELETE
- `app/api/orders/route.ts` — POST create, GET list
- `app/api/admin/products/route.ts` — CRUD (gated)
- Validation: Zod schemas in `lib/validators/`

### Replace mocks

- Swap `/lib/mock-data.ts` calls with real fetches
- Server components fetch direct via Mongoose (no fetch round-trip)
- Client components use TanStack Query against route handlers

---

## Phase 3 — Auth Module (3-4 days)

- NextAuth v5 + Mongoose adapter
- Providers: Google OAuth + Email magic link (Resend)
- Session: JWT strategy, role claim
- Middleware (`middleware.ts`): protect `/account/*`, `/admin/*`, `/checkout`
- Route protection helpers: `requireUser()`, `requireAdmin()` in server actions
- UI: sign-in modal, account dropdown, role-based admin nav
- Account pages: profile edit, address book, order history list, order detail w/ timeline

---

## Phase 4 — Checkout + Payments + Email (4-5 days)

- Stripe Checkout Sessions (hosted) — simplest, PCI offloaded
- `POST /api/checkout` — creates session, returns URL
- Webhook `POST /api/webhooks/stripe` — verify signature, mark order `paid`, decrement stock, fire email
- Order statuses: `pending → paid → fulfilled → shipped → delivered | cancelled | refunded`
- Resend + React Email templates:
  - Order confirmation
  - Shipping notification
  - Magic link sign-in
  - Abandoned cart (Phase 7)
- Admin order panel: status transitions, tracking number input

---

## Phase 5 — AI Integration (2 weeks)

Five AI surfaces. Build infra first, features second.

### 5.0 AI infra

- `lib/ai/client.ts` — OpenAI + Anthropic clients
- `lib/ai/embeddings.ts` — `text-embedding-3-small` for products + queries
- Vector store: **MongoDB Atlas Vector Search** (stays in one DB) — index on `Product.embedding`
- Backfill script: embed every product (`title + description + tags + occasion`) → store in `embedding` field
- Image embeddings: **OpenAI CLIP via Replicate** or self-hosted `clip-vit-base-patch32` — store in `imageEmbedding`
- Rate limit: Upstash Redis token bucket per IP + per user

### 5.1 AI Style Assistant (chat)

- `POST /api/ai/chat` — streaming (Vercel AI SDK `streamText`)
- System prompt: persona = luxury concierge, tone curated, never pushy
- **Tool calls**:
  - `searchProducts(query, filters)` — vector + filter hybrid
  - `getProduct(slug)`
  - `compareProducts(slugs[])`
- RAG: retrieve top-8 products by embedding similarity, inject as context
- UI: existing `AIAssistant` widget — wire to `useChat` from AI SDK, render product cards inline in chat

### 5.2 Visual search

- `POST /api/ai/visual-search` — accept image
- Pipeline: upload → CLIP image embedding → vector search on `Product.imageEmbedding` → return top 12
- Optional: GPT-4o vision describes image first → also do text embedding search → merge (RRF rerank)
- UI: drop zone, loading state, results grid

### 5.3 Smart size guide

- Per product: `dimensions`, `capacity` (liters), `fits` array (e.g., `["13in laptop","A4 folder","water bottle"]`)
- `POST /api/ai/size-guide` — user describes what they carry / occasion
- LLM matches user intent against product capacity + fits → recommends size + reasoning
- UI: chat-style mini-flow inside size drawer with quick-pick chips ("daily commute", "evening out", "travel")

### 5.4 Personalization engine

- Track events (Phase 6) — view, add-to-cart, purchase, dwell time
- User vector = weighted avg of viewed product embeddings (decay over time)
- `getRecommendations(userId, k)` — vector search w/ user vector, exclude already-purchased
- Cold start: trending (most viewed last 7d) + editorial picks
- Surfaces: PDP "you may also like", home "for you" rail, post-cart "complete the look"

### 5.5 Admin product description generator

- Admin uploads image(s) → `POST /api/admin/ai/generate-product`
- Pipeline: GPT-4o vision → structured JSON output (Zod-validated):
  ```
  { title, description, seoTitle, seoDescription, tags[],
    marketingCopy, suggestedCategory, suggestedColors[] }
  ```
- UI: upload → preview → edit → save. Regenerate per field. Keep human in loop.

---

## Phase 6 — Analytics + Behavior Tracking (3-4 days)

- `Event` model writes via `/api/events` (batched, fire-and-forget from client)
- Client hook: `useTrack()` — view, hover (debounced), add-to-cart, search, ai-query
- PostHog for funnel/session replay (optional but recommended)
- Admin analytics dashboard:
  - Top viewed products
  - Conversion funnel (view → cart → checkout → paid)
  - AI assistant usage + click-through to PDP
  - Visual search top queries
  - Search-to-purchase rate
- Charts: `recharts` or `tremor`

---

## Phase 7 — Polish + Growth (1 week)

- Abandoned cart email (cron via Vercel Cron, 1h + 24h)
- Wishlist
- Reviews + ratings (with photo upload)
- Product Q&A (LLM-assisted first-draft answers, admin approves)
- Sitemap, robots, structured data (Product schema.org JSON-LD — feeds Google Shopping)
- OG image generation (`next/og`) per product
- Lighthouse pass: LCP < 2s, CLS < 0.05
- Accessibility audit (axe)

---

## Phase 8 — Deploy + Ops

- Vercel project, env vars per env
- MongoDB Atlas: prod cluster, IP allowlist, backup policy
- Stripe live keys, webhook endpoint
- Sentry for error tracking
- Resend domain verification (SPF/DKIM)
- Cloudflare in front (optional, image opt + WAF)
- Status page (cron-job.org → `/api/health`)

---

## Critical sequencing notes

- **Embed catalog right after seeding** — don't bolt on later
- **Build admin AI generator early in Phase 5** — speeds product onboarding for rest of testing
- **Events tracking (Phase 6) starts logging in Phase 1** — dashboard built later, data accumulates from day one
- **Auth before checkout** — Phase 3 must precede 4

## Risk + mitigation

- LLM cost overrun → cache responses (Redis), use Haiku/4o-mini for routing, Opus/4o only for final
- Visual search latency → precompute image embeddings on upload, not at query time
- Stock race conditions → Mongoose `$inc` w/ conditional `stock >= qty` filter
- Vendor lock → abstract `lib/ai/provider.ts` so OpenAI ↔ Anthropic swap is one file

## Timeline

Solo dev, full-time: ~6-8 weeks to launchable MVP. Phases 1-4 = MVP-able shop. AI (Phase 5) makes it the product.
