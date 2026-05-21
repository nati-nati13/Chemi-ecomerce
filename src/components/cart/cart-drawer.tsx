"use client";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/stores/cart";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const items = useCart((s) => s.items);
  const isOpen = useCart((s) => s.isOpen);
  const setOpen = useCart((s) => s.setOpen);
  const updateQty = useCart((s) => s.updateQty);
  const remove = useCart((s) => s.remove);
  const total = useCart((s) => s.total());

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-full max-w-md flex-col p-0">
        <SheetHeader className="border-b">
          <SheetTitle>Your Bag</SheetTitle>
          <p className="text-xs text-muted-foreground">
            {items.length === 0 ? "Empty" : `${items.length} piece${items.length > 1 ? "s" : ""}`}
          </p>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="grid place-items-center h-full p-8 text-center">
              <div>
                <p className="text-muted-foreground">Your bag is empty.</p>
                <Button asChild className="mt-4" onClick={() => setOpen(false)}>
                  <Link href="/shop">Discover the Collection</Link>
                </Button>
              </div>
            </div>
          ) : (
            <ul className="divide-y">
              {items.map((it) => (
                <li key={`${it.productId}-${it.color}`} className="flex gap-4 p-4">
                  <Link
                    href={`/shop/${it.slug}`}
                    onClick={() => setOpen(false)}
                    className="relative h-28 w-24 shrink-0 overflow-hidden bg-muted"
                  >
                    <Image src={it.image} alt={it.title} fill className="object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/shop/${it.slug}`}
                      onClick={() => setOpen(false)}
                      className="text-sm font-display line-clamp-2"
                    >
                      {it.title}
                    </Link>
                    {it.color && (
                      <p className="text-xs text-muted-foreground mt-1">{it.color}</p>
                    )}
                    <p className="text-sm mt-1 tabular-nums">{formatPrice(it.price * it.qty)}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex items-center border border-input rounded-sm h-8">
                        <button
                          onClick={() => updateQty(it.productId, it.qty - 1, it.color)}
                          className="h-8 w-7 grid place-items-center"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs tabular-nums">{it.qty}</span>
                        <button
                          onClick={() => updateQty(it.productId, it.qty + 1, it.color)}
                          className="h-8 w-7 grid place-items-center"
                          aria-label="Increase"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => remove(it.productId, it.color)}
                        className="ml-auto text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
                      >
                        <X className="h-3 w-3" />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="flex-col gap-3 border-t p-4 sm:flex-col sm:justify-stretch">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="tabular-nums">{formatPrice(total)}</span>
            </div>
            <Separator />
            <p className="text-xs text-muted-foreground">
              Shipping and taxes calculated at checkout.
            </p>
            <Button asChild size="lg" className="w-full" onClick={() => setOpen(false)}>
              <Link href="/checkout">Checkout</Link>
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
