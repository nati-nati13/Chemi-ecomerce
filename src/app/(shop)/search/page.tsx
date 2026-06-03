"use client";

import { useMemo, useState } from "react";
import { Search as SearchIcon, ImagePlus, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/product-card";

const POPULAR = ["Silk", "Leather", "Gold", "Evening", "Camel"];

export default function SearchPage() {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return PRODUCTS.filter((p) =>
      [p.title, p.brand, p.category, p.occasion, ...p.colors].join(" ").toLowerCase().includes(t),
    );
  }, [q]);

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10 lg:py-20">
      <span className="eyebrow">Find your piece</span>
      <h1 className="display mt-3 text-5xl text-ivory lg:text-7xl">Search</h1>

      {/* search bar */}
      <div className="mt-10 flex items-center gap-4 border-b border-border pb-4">
        <SearchIcon className="size-5 text-muted-foreground" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search dresses, bags, brands…"
          className="flex-1 bg-transparent font-serif text-2xl font-light outline-none placeholder:text-muted-foreground lg:text-3xl"
        />
        <button
          onClick={() => toast("Visual search — AI image lookup wired in Phase 5")}
          className="eyebrow inline-flex items-center gap-2 !text-muted-foreground hover:!text-gold"
        >
          <ImagePlus className="size-4" /> Visual
        </button>
      </div>

      {/* AI semantic hint */}
      <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Sparkles className="size-3 text-gold" />
        Semantic search understands intent — try "something for a quiet evening".
      </p>

      {/* popular */}
      {!q && (
        <div className="mt-10">
          <p className="eyebrow !text-muted-foreground">Popular searches</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {POPULAR.map((p) => (
              <button
                key={p}
                onClick={() => setQ(p)}
                className="border border-border px-4 py-2 text-sm text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* results */}
      {q && (
        <>
          <p className="mt-10 eyebrow !text-muted-foreground">
            {results.length} result{results.length !== 1 && "s"} for "{q}"
          </p>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {results.length === 0 && (
            <p className="py-24 text-center font-serif text-2xl font-light text-muted-foreground">
              No pieces found. Try the AI Stylist instead.
            </p>
          )}
        </>
      )}
    </div>
  );
}
