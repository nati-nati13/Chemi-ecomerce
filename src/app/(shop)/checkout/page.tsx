"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles, Lock, Check } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { getProductById } from "@/lib/data";
import { formatPrice, formatAmount, vatFor, convert, SYMBOLS } from "@/lib/currency";
import { ProductImage } from "@/components/product-image";

const FREE_SHIP_USD = 500;
const SHIP_USD = 25;

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useStore((s) => s.cart);
  const clearCart = useStore((s) => s.clearCart);
  const currency = useStore((s) => s.currency);
  const setCurrency = useStore((s) => s.setCurrency);
  const hydrated = useHydrated();
  const cur = hydrated ? currency : "USD";

  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<{ code: string; discountUsd: number } | null>(null);
  const [placing, setPlacing] = useState(false);

  const lines = cart.map((l) => ({ line: l, product: getProductById(l.productId) })).filter((x) => x.product);
  const subtotalUsd = lines.reduce((s, { line, product }) => s + product!.price * line.qty, 0);
  const discountUsd = applied?.discountUsd ?? 0;
  const afterDiscountUsd = subtotalUsd - discountUsd;
  const shipUsd = afterDiscountUsd >= FREE_SHIP_USD ? 0 : SHIP_USD;
  const vat = vatFor(afterDiscountUsd, cur);
  const total = convert(afterDiscountUsd, cur) + convert(shipUsd, cur) + vat;

  async function applyCode() {
    const res = await fetch("/api/discount", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: code.trim(), subtotalUsd }),
    });
    const data = await res.json();
    if (!res.ok) { toast.error(data.error ?? "Invalid code"); return; }
    setApplied({ code: data.code, discountUsd: data.discountUsd });
    toast.success(`${data.code} applied`);
  }

  async function placeOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPlacing(true);
    const fd = new FormData(e.currentTarget);

    // create PaymentIntent (Stripe or mock)
    const ciRes = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map((l) => ({ productId: l.productId, size: l.size, qty: l.qty })),
        currency: cur,
        discountCode: applied?.code,
      }),
    });
    const ciData = await ciRes.json();
    if (!ciRes.ok) { toast.error("Checkout error"); setPlacing(false); return; }

    // create order record
    await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        guestEmail: fd.get("email"),
        items: cart.map((l) => ({ productId: l.productId, size: l.size, qty: l.qty })),
        currency: cur,
        discountCode: applied?.code,
        shippingAddress: {
          line1: fd.get("address"),
          city: fd.get("city"),
          postcode: fd.get("postcode"),
          country: cur === "EUR" ? "EU" : cur === "GBP" ? "GB" : "US",
        },
      }),
    });

    // mock: skip Stripe.js, go straight to success
    if (ciData.mock) {
      clearCart();
      router.push("/checkout/success");
      return;
    }

    // real: Stripe.js confirmPayment would go here (Phase 4 full wiring)
    clearCart();
    router.push("/checkout/success");
    setPlacing(false);
  }

  if (hydrated && lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-5 py-32 text-center">
        <h1 className="display text-4xl text-ivory">Your bag is empty</h1>
        <Link href="/shop" className="eyebrow bg-gold px-7 py-4 !text-background hover:bg-gold-light">Shop the edit</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10 lg:py-16">
      <h1 className="display text-4xl text-ivory lg:text-5xl">Checkout</h1>

      <form onSubmit={placeOrder} className="mt-10 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        {/* form */}
        <div className="space-y-12">
          <Section n="01" title="Contact">
            <p className="mb-4 text-sm text-muted-foreground">
              Checkout as a guest, or{" "}
              <Link href="/login" className="link-underline text-gold">sign in</Link> for faster checkout.
            </p>
            <Field name="email" label="Email" type="email" placeholder="you@example.com" required />
          </Section>

          <Section n="02" title="Shipping address">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field name="firstName" label="First name" required />
              <Field name="lastName" label="Last name" required />
              <Field name="address" label="Address" className="sm:col-span-2" required />
              <Field name="city" label="City" required />
              <Field name="postcode" label="Postal code" required />
              <div>
                <label className="eyebrow !text-muted-foreground">Region</label>
                <select
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "EU") setCurrency("EUR");
                    else if (v === "UK") setCurrency("GBP");
                    else setCurrency("USD");
                  }}
                  className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm outline-none focus:border-gold"
                >
                  <option className="bg-card" value="US">United States (USD)</option>
                  <option className="bg-card" value="EU">European Union (EUR · VAT)</option>
                  <option className="bg-card" value="UK">United Kingdom (GBP)</option>
                </select>
              </div>
              <Field label="Phone" type="tel" />
            </div>
          </Section>

          <Section n="03" title="Payment">
            <div className="flex items-center gap-2 border border-gold/30 bg-card/50 px-4 py-3 text-sm text-ivory/85">
              <Lock className="size-4 text-gold" />
              Secured by Stripe — card fields wired in Phase 4.
            </div>
            <div className="mt-4 grid gap-4">
              <Field label="Card number" placeholder="4242 4242 4242 4242" />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Expiry" placeholder="MM / YY" />
                <Field label="CVC" placeholder="123" />
              </div>
            </div>
          </Section>
        </div>

        {/* summary */}
        <aside className="h-fit border border-border bg-card/40 p-7 lg:sticky lg:top-28">
          <p className="eyebrow !text-muted-foreground">Order · {SYMBOLS[cur]} {cur}</p>

          <div className="mt-6 max-h-64 space-y-4 overflow-y-auto">
            {lines.map(({ line, product }) => (
              <div key={`${line.productId}-${line.size}`} className="flex gap-3">
                <div className="relative aspect-[3/4] w-14 shrink-0">
                  <ProductImage src={product!.image} alt={product!.title} tone={product!.tone} glyph={product!.brand[0]} sizes="56px" />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-serif text-base leading-tight text-ivory">{product!.title}</p>
                  <p className="text-xs text-muted-foreground">Size {line.size} · Qty {line.qty}</p>
                </div>
                <span className="text-sm text-muted-foreground">{formatPrice(product!.price * line.qty, cur)}</span>
              </div>
            ))}
          </div>

          {/* discount */}
          <div className="mt-6 flex gap-2 border-t border-border pt-6">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Discount code"
              className="flex-1 border border-border bg-transparent px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
            <button type="button" onClick={applyCode} className="eyebrow border border-border px-4 hover:border-gold hover:text-gold">Apply</button>
          </div>
          {applied && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-gold">
              <Check className="size-3" /> {applied.code} applied
            </p>
          )}
          <p className="mt-2 text-[0.7rem] text-muted-foreground">Try ATELIER10 or VIP20</p>

          {/* totals */}
          <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
            <Row label="Subtotal" value={formatPrice(subtotalUsd, cur)} />
            {discountUsd > 0 && <Row label="Discount" value={`− ${formatPrice(discountUsd, cur)}`} accent />}
            <Row label="Shipping" value={shipUsd === 0 ? "Complimentary" : formatPrice(shipUsd, cur)} />
            {vat > 0 && <Row label="VAT (21%)" value={formatAmount(vat, cur)} />}
          </dl>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
            <span className="eyebrow !text-ivory">Total</span>
            <span className="font-serif text-2xl text-ivory">{formatAmount(total, cur)}</span>
          </div>

          <button
            type="submit"
            disabled={placing}
            className="eyebrow mt-6 flex w-full items-center justify-center gap-2 bg-gold py-4 !text-background transition-colors hover:bg-gold-light disabled:opacity-60"
          >
            {placing ? "Placing order…" : `Pay ${formatAmount(total, cur)}`}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.7rem] text-muted-foreground">
            <Sparkles className="size-3 text-gold" /> Free AI styling on every order
          </p>
        </aside>
      </form>
    </div>
  );
}

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-6 flex items-center gap-3">
        <span className="eyebrow !text-gold">{n}</span>
        <h2 className="font-serif text-2xl font-light text-ivory">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  className,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label className="eyebrow !text-muted-foreground">{label}</label>
      <input
        {...props}
        className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm outline-none transition-colors focus:border-gold"
      />
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={accent ? "text-gold" : "text-ivory"}>{value}</dd>
    </div>
  );
}
