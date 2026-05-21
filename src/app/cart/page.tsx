"use client";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/lib/stores/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const updateQty = useCart((s) => s.updateQty);
  const remove = useCart((s) => s.remove);
  const total = useCart((s) => s.total());

  if (items.length === 0) {
    return (
      <div className="container py-32 text-center">
        <h1 className="text-3xl font-display tracking-tight">Your bag is empty</h1>
        <p className="mt-3 text-muted-foreground">Let's find something for you.</p>
        <Button asChild className="mt-8">
          <Link href="/shop">Discover the Collection</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-4xl md:text-5xl font-display tracking-tight">Your Bag</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y border-y">
          {items.map((it) => (
            <li key={`${it.productId}-${it.color}`} className="flex gap-6 py-6">
              <Link
                href={`/shop/${it.slug}`}
                className="relative h-36 w-28 shrink-0 overflow-hidden bg-muted"
              >
                <Image src={it.image} alt={it.title} fill className="object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-4">
                  <div>
                    <Link href={`/shop/${it.slug}`} className="text-base font-display">
                      {it.title}
                    </Link>
                    {it.color && (
                      <p className="text-xs text-muted-foreground mt-1">Colour: {it.color}</p>
                    )}
                  </div>
                  <p className="tabular-nums">{formatPrice(it.price * it.qty)}</p>
                </div>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex items-center border border-input rounded-sm h-9">
                    <button
                      onClick={() => updateQty(it.productId, it.qty - 1, it.color)}
                      className="h-9 w-9 grid place-items-center"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-8 text-center text-xs tabular-nums">{it.qty}</span>
                    <button
                      onClick={() => updateQty(it.productId, it.qty + 1, it.color)}
                      className="h-9 w-9 grid place-items-center"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => remove(it.productId, it.color)}
                    className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                  >
                    <X className="h-3 w-3" /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-24 lg:self-start space-y-4 border p-6 rounded-sm">
          <h2 className="text-lg font-display">Summary</h2>
          <Separator />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <Separator />
          <div className="flex justify-between text-base font-medium">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>
          <Button asChild size="lg" className="w-full">
            <Link href="/checkout">Checkout</Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}
