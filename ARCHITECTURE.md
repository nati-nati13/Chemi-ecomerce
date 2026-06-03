# ATELIER — Site Architecture & User Flows

> AI-powered fashion styling platform. Quiet-luxury. Women 20–45.
> _(working name — final brand TBD)_

---

## 1. Information Architecture (route map)

```
/                              Home — editorial hero, curated edits, AI stylist entry
│
├── /shop                      Product Listing (all)
│   ├── /shop/[category]       dresses · bags · shoes · accessories · outfits
│   └── /shop?filter=…         color, size, price, brand, occasion (query-driven)
│
├── /product/[slug]            Product Details — gallery, AI "complete the look"
│
├── /search                    Search — text + AI semantic, visual (photo upload)
│
├── /stylist                   AI Stylist Chat — conversational styling
│   └── /stylist/look/[id]     AI-generated look (shareable)
│
├── /wishlist                  Saved products + saved outfits (tabs)
│
├── /cart                      Cart drawer (global) + full page
│
├── /checkout                  Checkout — guest allowed, multi-currency, VAT
│   └── /checkout/success
│
├── /account                   User Profile (auth)
│   ├── /account/orders
│   ├── /account/favorites     → mirrors wishlist
│   ├── /account/style         style preferences (feeds AI personalization)
│   └── /account/settings      currency, addresses, password
│
├── /admin                     Admin Panel (role: admin)
│   ├── /admin/products        CRUD + AI description generator
│   ├── /admin/orders
│   ├── /admin/inventory       stock tracking, low-stock alerts
│   ├── /admin/discounts       discount codes
│   └── /admin/customers
│
├── /login   /register         Auth (email+password, Google)
└── /(legal)  about · shipping · returns · privacy
```

### Layout groups (Next.js App Router)
```
app/
├── (shop)/         public store — shared header/footer, cart drawer
├── (auth)/         login/register — minimal centered layout
├── account/        customer dashboard — sidebar layout (protected)
└── admin/          admin — separate chrome (role-gated)
```

---

## 2. Global UI primitives (persist across routes)

| Element            | Behavior |
|--------------------|----------|
| **Header**         | Logo · nav (Shop, Stylist, About) · search · wishlist · account · cart count · currency switch |
| **Cart drawer**    | Slide-over (shadcn `sheet`), opens on add-to-cart, live subtotal |
| **AI Stylist FAB** | Floating entry to `/stylist`, present on all shop pages |
| **Currency**       | USD / EUR / GBP — persisted (cookie), drives price + VAT display |
| **Toasts**         | Add-to-bag, wishlist, errors |

---

## 3. Core user flows

### A. Browse → Buy (guest)
```
Home → Shop/Category → Product Details → Add to Bag
  → Cart drawer → Checkout (guest email)
  → Address + Currency/VAT → Pay (Stripe) → Success
```

### B. AI-assisted styling
```
Any page → AI Stylist FAB → /stylist
  → describe need / upload photo / pick base item
  → AI returns Look (3–5 products + reasoning)
  → save to Wishlist  OR  add full look to Bag
```

### C. Personalization loop
```
Register → set style prefs (/account/style)
  → AI recommendations on Home + Product pages adapt
  → "Personalized for you" edit
```

### D. Wishlist → conversion
```
Product/Look → ♥ save → /wishlist (Products tab | Outfits tab)
  → move to bag  OR  share look
```

### E. Admin product lifecycle
```
/admin/products → New → fill specs → "Generate description" (AI)
  → review/edit → publish → stock set in /admin/inventory
  → low-stock alert when below threshold
```

---

## 4. Data entities (forward ref → Phase 2 Mongoose)

```
User(role, stylePrefs, currency, addresses[], favorites[], savedLooks[])
Product(slug, title, desc, priceByCurrency{}, images[], category,
        attributes{color,size,occasion}, stock, lowStockThreshold, embedding)
Look(items[], source: ai|editorial, reasoning, ownerId?)
Cart(items[], currency)
Order(items[], currency, subtotal, vat, shipping, discountCode, total, status)
DiscountCode(code, type, value, expiry, usageLimit)
Review(productId, rating, body, aiSummary)
```

> **Business rules baked in**: multi-currency (USD/EUR/GBP) · guest checkout ·
> discount codes · inventory tracking · favorites (products + outfits) ·
> VAT for EU customers.

---

## 5. Build phases

```
P0 Scaffold ─► P1 Design system + page structure (THIS deliverable)
   ─► P2 Backend + Mongoose ─► P3 Auth (email/pw + Google, roles)
   ─► P4 Stripe + multi-currency + VAT ─► P5 AI (stylist, recs, descriptions, looks)
   ─► P6 Polish + deploy
```

This deliverable = **P1**: architecture (above) + design system + all screen structure on mock data.
