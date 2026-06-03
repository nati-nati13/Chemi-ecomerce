"use client";

import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";
import { toast } from "sonner";
import type { Look } from "@/lib/types";
import { getProductById } from "@/lib/data";
import { ProductImage } from "./product-image";
import { Price } from "./price";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

export function LookCard({ look }: { look: Look }) {
  const products = look.productIds.map(getProductById).filter(Boolean);
  const total = products.reduce((s, p) => s + (p?.price ?? 0), 0);
  const toggle = useStore((s) => s.toggleWishLook);
  const wished = useStore((s) => s.wishLooks.includes(look.id));
  const addToCart = useStore((s) => s.addToCart);
  const hydrated = useHydrated();

  return (
    <article className="group flex flex-col border border-border bg-card/40">
      <div className="grid grid-cols-3">
        {products.map((p, i) => (
          <div key={p!.id} className="relative aspect-[3/4] border-r border-border last:border-r-0">
            <ProductImage src={p!.image} alt={p!.title} tone={p!.tone} glyph={p!.brand[0]} sizes="20vw" />
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <span className="eyebrow inline-flex items-center gap-1.5">
            <Sparkles className="size-3" /> {look.source === "ai" ? "AI Look" : "Editorial"}
          </span>
          <button
            onClick={() => {
              toggle(look.id);
              toast(wished ? "Look removed" : "Look saved");
            }}
            aria-label="Save look"
          >
            <Heart className={cn("size-4 transition-all", hydrated && wished ? "fill-gold text-gold" : "text-muted-foreground")} />
          </button>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-light">{look.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{look.rationale}</p>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <Price usd={total} className="text-sm text-muted-foreground" />
          <button
            onClick={() => {
              products.forEach((p) => addToCart(p!.id, p!.sizes[0]));
              toast("Look added to bag");
            }}
            className="eyebrow link-underline text-ivory hover:text-gold"
          >
            Shop the look
          </button>
        </div>
      </div>
    </article>
  );
}
