"use client";
import * as React from "react";
import { Heart, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/stores/cart";
import type { Product } from "@/types";

export function AddToCart({ product }: { product: Product }) {
  const [qty, setQty] = React.useState(1);
  const [color, setColor] = React.useState(product.colors[0]?.name);
  const add = useCart((s) => s.add);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {product.colors.map((c) => (
          <button
            key={c.name}
            onClick={() => setColor(c.name)}
            className={`text-[10px] uppercase tracking-widest px-3 h-8 border rounded-sm transition-colors ${
              color === c.name
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input hover:bg-accent"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <div className="flex items-center border border-input rounded-sm h-12">
          <Button
            variant="ghost"
            size="icon"
            className="h-12 w-10"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-8 text-center tabular-nums">{qty}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-12 w-10"
            onClick={() => setQty((q) => q + 1)}
            aria-label="Increase"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <Button
          size="lg"
          className="flex-1"
          onClick={() =>
            add({
              productId: product.id,
              slug: product.slug,
              title: product.title,
              price: product.price,
              image: product.images[0],
              color,
              qty,
            })
          }
        >
          Add to Bag — {qty}
        </Button>
        <Button variant="outline" size="icon" className="h-12 w-12" aria-label="Wishlist">
          <Heart className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
