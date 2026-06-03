"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { ProductImage } from "./product-image";
import { Price } from "./price";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const toggle = useStore((s) => s.toggleWishProduct);
  const wished = useStore((s) => s.wishProducts.includes(product.id));
  const addToCart = useStore((s) => s.addToCart);
  const hydrated = useHydrated();

  const low = product.stock <= product.lowStockThreshold && product.stock > 0;
  const out = product.stock === 0;

  return (
    <article className="group relative">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Link href={`/product/${product.slug}`} aria-label={product.title}>
          <ProductImage
            src={product.image}
            alt={product.title}
            tone={product.tone}
            glyph={product.brand[0]}
            priority={priority}
          />
        </Link>

        {/* status labels */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="eyebrow bg-background/70 px-2 py-1 backdrop-blur-sm">New</span>
          )}
          {low && <span className="eyebrow bg-background/70 px-2 py-1 backdrop-blur-sm text-destructive">Only {product.stock} left</span>}
          {out && <span className="eyebrow bg-background/70 px-2 py-1 backdrop-blur-sm">Sold out</span>}
        </div>

        {/* wishlist */}
        <button
          onClick={() => {
            toggle(product.id);
            toast(wished ? "Removed from wishlist" : "Saved to wishlist");
          }}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 grid size-9 place-items-center bg-background/60 backdrop-blur-sm transition-colors hover:bg-background"
        >
          <Heart
            className={cn("size-4 transition-all", hydrated && wished ? "fill-gold text-gold" : "text-ivory")}
          />
        </button>

        {/* quick add */}
        {!out && (
          <button
            onClick={() => {
              addToCart(product.id, product.sizes[0]);
              toast("Added to bag");
            }}
            className="eyebrow absolute inset-x-0 bottom-0 translate-y-full bg-background/85 py-3 text-center text-ivory backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 hover:!text-gold"
          >
            Add to bag
          </button>
        )}
      </div>

      <Link href={`/product/${product.slug}`} className="mt-4 block">
        <p className="eyebrow !text-muted-foreground">{product.brand}</p>
        <h3 className="mt-1 font-serif text-xl font-light leading-tight">{product.title}</h3>
        <Price usd={product.price} className="mt-1 block text-sm text-muted-foreground" />
      </Link>
    </article>
  );
}
