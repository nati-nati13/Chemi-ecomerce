"use client";

import Link from "next/link";
import { X, Minus, Plus } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useStore } from "@/lib/store";
import { getProductById } from "@/lib/data";
import { formatPrice } from "@/lib/currency";
import { ProductImage } from "./product-image";
import { useHydrated } from "@/lib/use-hydrated";

export function CartDrawer() {
  const open = useStore((s) => s.cartOpen);
  const setOpen = useStore((s) => s.setCartOpen);
  const cart = useStore((s) => s.cart);
  const setQty = useStore((s) => s.setQty);
  const remove = useStore((s) => s.removeFromCart);
  const currency = useStore((s) => s.currency);
  const hydrated = useHydrated();

  const lines = cart
    .map((l) => ({ line: l, product: getProductById(l.productId) }))
    .filter((x) => x.product);
  const subtotal = lines.reduce((s, { line, product }) => s + product!.price * line.qty, 0);
  const cur = hydrated ? currency : "USD";

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-l border-border bg-background p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="eyebrow !text-ivory">Your Bag · {lines.length}</SheetTitle>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="font-serif text-2xl font-light text-muted-foreground">Your bag is empty</p>
            <Link href="/shop" onClick={() => setOpen(false)} className="eyebrow link-underline text-gold">
              Continue shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              {lines.map(({ line, product }) => (
                <div key={`${line.productId}-${line.size}`} className="flex gap-4 border-b border-border py-5">
                  <Link href={`/product/${product!.slug}`} onClick={() => setOpen(false)} className="relative aspect-[3/4] w-20 shrink-0">
                    <ProductImage src={product!.image} alt={product!.title} tone={product!.tone} glyph={product!.brand[0]} sizes="80px" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="eyebrow !text-muted-foreground">{product!.brand}</p>
                        <p className="font-serif text-lg font-light leading-tight">{product!.title}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">Size {line.size}</p>
                      </div>
                      <button onClick={() => remove(line.productId, line.size)} aria-label="Remove">
                        <X className="size-4 text-muted-foreground hover:text-ivory" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-border">
                        <button onClick={() => setQty(line.productId, line.size, line.qty - 1)} className="grid size-8 place-items-center hover:text-gold" aria-label="Decrease">
                          <Minus className="size-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{line.qty}</span>
                        <button onClick={() => setQty(line.productId, line.size, line.qty + 1)} className="grid size-8 place-items-center hover:text-gold" aria-label="Increase">
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="text-sm text-muted-foreground">{formatPrice(product!.price * line.qty, cur)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border px-6 py-5">
              <div className="flex justify-between">
                <span className="eyebrow !text-muted-foreground">Subtotal</span>
                <span className="font-serif text-xl">{formatPrice(subtotal, cur)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Shipping &amp; taxes calculated at checkout.</p>
              <Link
                href="/checkout"
                onClick={() => setOpen(false)}
                className="eyebrow mt-5 block bg-gold py-4 text-center !text-background transition-colors hover:bg-gold-light"
              >
                Proceed to checkout
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
