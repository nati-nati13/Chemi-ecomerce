"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/stores/cart";
import { formatPrice } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Lock } from "lucide-react";

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const total = useCart((s) => s.total());
  const clear = useCart((s) => s.clear);
  const [done, setDone] = React.useState(false);

  if (items.length === 0 && !done) {
    return (
      <div className="container py-32 text-center">
        <h1 className="text-3xl font-display">Your bag is empty</h1>
        <Button asChild className="mt-8">
          <Link href="/shop">Shop the Collection</Link>
        </Button>
      </div>
    );
  }

  if (done) {
    return (
      <div className="container py-24 max-w-md text-center">
        <h1 className="text-4xl font-display tracking-tight">Order confirmed</h1>
        <p className="mt-4 text-muted-foreground">
          Thank you. A confirmation has been sent to your email. (Stripe + email wiring lands in
          Phase 4.)
        </p>
        <Button asChild className="mt-8">
          <Link href="/account/orders">View Orders</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="text-4xl font-display tracking-tight">Checkout</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_400px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            clear();
            setDone(true);
          }}
          className="space-y-10"
        >
          <section>
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Contact
            </h2>
            <Input type="email" required placeholder="Email" />
          </section>
          <Separator />
          <section className="space-y-3">
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
              Shipping address
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <Input required placeholder="First name" />
              <Input required placeholder="Last name" />
            </div>
            <Input required placeholder="Address line 1" />
            <Input placeholder="Address line 2 (optional)" />
            <div className="grid sm:grid-cols-3 gap-3">
              <Input required placeholder="City" />
              <Input placeholder="State / Region" />
              <Input required placeholder="Postal code" />
            </div>
            <Input required placeholder="Country" />
            <Input placeholder="Phone (for delivery)" />
          </section>
          <Separator />
          <section>
            <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
              Payment
            </h2>
            <div className="rounded-sm border border-dashed p-6 text-sm text-muted-foreground flex items-center gap-3">
              <Lock className="h-4 w-4" />
              <span>
                Stripe Checkout wires up in Phase 4. For now, click "Place order" to simulate.
              </span>
            </div>
          </section>
          <Button type="submit" size="lg" className="w-full">
            Place Order — {formatPrice(total)}
          </Button>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start space-y-4 border p-6 rounded-sm">
          <h2 className="text-lg font-display">Order summary</h2>
          <ul className="space-y-3 max-h-72 overflow-y-auto">
            {items.map((it) => (
              <li key={`${it.productId}-${it.color}`} className="flex gap-3 text-sm">
                <div className="relative h-16 w-12 shrink-0 bg-muted">
                  <Image src={it.image} alt={it.title} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="line-clamp-1 font-display">{it.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {it.color} · Qty {it.qty}
                  </p>
                </div>
                <p className="tabular-nums">{formatPrice(it.price * it.qty)}</p>
              </li>
            ))}
          </ul>
          <Separator />
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span>Free</span>
          </div>
          <Separator />
          <div className="flex justify-between text-base font-medium">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
