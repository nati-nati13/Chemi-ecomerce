"use client";

import Link from "next/link";
import { X, Minus, Plus, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { getProductById } from "@/lib/data";
import { formatPrice, formatAmount, vatFor, convert } from "@/lib/currency";
import { ProductImage } from "@/components/product-image";

const FREE_SHIP_USD = 500;
const SHIP_USD = 25;

export default function CartPage() {
  const cart = useStore((s) => s.cart);
  const setQty = useStore((s) => s.setQty);
  const remove = useStore((s) => s.removeFromCart);
  const currency = useStore((s) => s.currency);
  const hydrated = useHydrated();
  const cur = hydrated ? currency : "USD";

  const lines = cart.map((l) => ({ line: l, product: getProductById(l.productId) })).filter((x) => x.product);
  const subtotalUsd = lines.reduce((s, { line, product }) => s + product!.price * line.qty, 0);
  const shipUsd = subtotalUsd >= FREE_SHIP_USD || subtotalUsd === 0 ? 0 : SHIP_USD;
  const vat = vatFor(subtotalUsd, cur);
  const total = convert(subtotalUsd, cur) + convert(shipUsd, cur) + vat;

  if (hydrated && lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-5 py-32 text-center">
        <span className="eyebrow">Your bag</span>
        <h1 className="display text-5xl text-ivory">Nothing here yet</h1>
        <p className="text-muted-foreground">Let the stylist compose something, or browse the edit.</p>
        <div className="mt-4 flex gap-3">
          <Link href="/shop" className="eyebrow bg-gold px-7 py-4 !text-background hover:bg-gold-light">Shop the edit</Link>
          <Link href="/stylist" className="eyebrow inline-flex items-center gap-2 border border-border px-7 py-4 hover:border-gold hover:text-gold">
            <Sparkles className="size-3.5" /> Ask the stylist
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10 lg:py-20">
      <span className="eyebrow">Review</span>
      <h1 className="display mt-3 text-5xl text-ivory lg:text-7xl">Your Bag</h1>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        {/* lines */}
        <div className="border-t border-border">
          {lines.map(({ line, product }) => (
            <div key={`${line.productId}-${line.size}`} className="flex gap-5 border-b border-border py-6">
              <Link href={`/product/${product!.slug}`} className="relative aspect-[3/4] w-28 shrink-0">
                <ProductImage src={product!.image} alt={product!.title} tone={product!.tone} glyph={product!.brand[0]} sizes="112px" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="eyebrow !text-muted-foreground">{product!.brand}</p>
                    <Link href={`/product/${product!.slug}`} className="font-serif text-xl font-light text-ivory hover:text-gold">{product!.title}</Link>
                    <p className="mt-1 text-xs text-muted-foreground">Size {line.size} · {product!.occasion}</p>
                  </div>
                  <button onClick={() => remove(line.productId, line.size)} aria-label="Remove"><X className="size-4 text-muted-foreground hover:text-ivory" /></button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="flex items-center border border-border">
                    <button onClick={() => setQty(line.productId, line.size, line.qty - 1)} className="grid size-9 place-items-center hover:text-gold" aria-label="Decrease"><Minus className="size-3" /></button>
                    <span className="w-9 text-center text-sm">{line.qty}</span>
                    <button onClick={() => setQty(line.productId, line.size, line.qty + 1)} className="grid size-9 place-items-center hover:text-gold" aria-label="Increase"><Plus className="size-3" /></button>
                  </div>
                  <span className="text-muted-foreground">{formatPrice(product!.price * line.qty, cur)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* summary */}
        <aside className="h-fit border border-border bg-card/40 p-7 lg:sticky lg:top-28">
          <p className="eyebrow !text-muted-foreground">Order summary</p>
          <dl className="mt-6 space-y-3 text-sm">
            <Row label="Subtotal" value={formatPrice(subtotalUsd, cur)} />
            <Row label="Shipping" value={shipUsd === 0 ? "Complimentary" : formatPrice(shipUsd, cur)} />
            {vat > 0 && <Row label="VAT (21%)" value={formatAmount(vat, cur)} />}
          </dl>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
            <span className="eyebrow !text-ivory">Total</span>
            <span className="font-serif text-2xl text-ivory">{formatAmount(total, cur)}</span>
          </div>
          <Link href="/checkout" className="eyebrow mt-7 block bg-gold py-4 text-center !text-background hover:bg-gold-light">Checkout</Link>
          <Link href="/shop" className="eyebrow link-underline mt-4 block text-center !text-muted-foreground hover:!text-gold">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-ivory">{value}</dd>
    </div>
  );
}
