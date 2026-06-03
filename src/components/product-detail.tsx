"use client";

import { useState } from "react";
import { Heart, Minus, Plus, Sparkles, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { ProductImage } from "./product-image";
import { Price } from "./price";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export function ProductDetail({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const addToCart = useStore((s) => s.addToCart);
  const toggle = useStore((s) => s.toggleWishProduct);
  const wished = useStore((s) => s.wishProducts.includes(product.id));
  const hydrated = useHydrated();

  const low = product.stock <= product.lowStockThreshold && product.stock > 0;

  return (
    <div className="grid gap-0 lg:grid-cols-2">
      {/* gallery */}
      <div className="relative aspect-[3/4] lg:aspect-auto lg:min-h-[80vh]">
        <ProductImage
          src={product.image}
          alt={product.title}
          tone={product.tone}
          glyph={product.brand[0]}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
          className="h-full"
        />
      </div>

      {/* buy box */}
      <div className="flex flex-col justify-center px-5 py-12 lg:px-16">
        <p className="eyebrow">{product.brand}</p>
        <h1 className="display mt-3 text-4xl text-ivory lg:text-6xl">{product.title}</h1>
        <Price usd={product.price} className="mt-4 text-xl text-muted-foreground" />

        <p className="mt-7 max-w-md leading-relaxed text-ivory/80">{product.description}</p>

        {/* size */}
        <div className="mt-9">
          <div className="flex items-center justify-between">
            <span className="eyebrow !text-muted-foreground">Size</span>
            <button className="eyebrow link-underline !text-muted-foreground hover:!text-gold">Size guide</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={cn(
                  "min-w-12 border px-4 py-3 text-sm transition-colors",
                  size === s ? "border-gold bg-gold text-background" : "border-border text-ivory hover:border-gold",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* qty + stock */}
        <div className="mt-7 flex items-center gap-6">
          <div className="flex items-center border border-border">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-11 place-items-center hover:text-gold" aria-label="Decrease">
              <Minus className="size-3.5" />
            </button>
            <span className="w-10 text-center">{qty}</span>
            <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="grid size-11 place-items-center hover:text-gold" aria-label="Increase">
              <Plus className="size-3.5" />
            </button>
          </div>
          {low && <span className="eyebrow !text-destructive">Only {product.stock} remaining</span>}
        </div>

        {/* actions */}
        <div className="mt-8 flex gap-3">
          <button
            onClick={() => {
              addToCart(product.id, size, qty);
              toast("Added to bag");
            }}
            className="eyebrow flex-1 bg-gold py-5 !text-background transition-colors hover:bg-gold-light"
          >
            Add to bag
          </button>
          <button
            onClick={() => {
              toggle(product.id);
              toast(wished ? "Removed from wishlist" : "Saved to wishlist");
            }}
            aria-label="Wishlist"
            className="grid w-16 place-items-center border border-border transition-colors hover:border-gold"
          >
            <Heart className={cn("size-5", hydrated && wished ? "fill-gold text-gold" : "text-ivory")} />
          </button>
        </div>

        {/* assurances */}
        <div className="mt-8 grid grid-cols-3 gap-4 border-y border-border py-6">
          {(
            [
              { Icon: Truck, label: "Complimentary shipping" },
              { Icon: RotateCcw, label: "30-day returns" },
              { Icon: ShieldCheck, label: "Authenticity assured" },
            ] as const
          ).map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <Icon className="size-4 text-gold" />
              <span className="text-[0.65rem] tracking-wide text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>

        {/* AI styling hint */}
        <div className="mt-6 flex items-start gap-3 border border-gold/30 bg-card/50 p-4">
          <Sparkles className="mt-0.5 size-4 shrink-0 text-gold" />
          <p className="text-sm leading-relaxed text-ivory/85">
            <span className="text-gold">Stylist note —</span> pairs beautifully for {product.occasion.toLowerCase()}.{" "}
            <a href="/stylist" className="link-underline text-gold">Ask the AI to complete this look.</a>
          </p>
        </div>

        {/* details */}
        <Accordion type="single" collapsible className="mt-8">
          <AccordionItem value="details" className="border-border">
            <AccordionTrigger className="eyebrow !text-ivory hover:!text-gold">Details &amp; care</AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {product.details.map((d) => (
                  <li key={d} className="flex gap-2"><span className="text-gold">—</span> {d}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="ship" className="border-border">
            <AccordionTrigger className="eyebrow !text-ivory hover:!text-gold">Shipping &amp; returns</AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
              Complimentary express shipping worldwide. Returns accepted within 30 days. Duties and
              VAT calculated at checkout based on your destination.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
