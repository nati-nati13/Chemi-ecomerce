"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import { ProductCard } from "./product-card";
import { cn } from "@/lib/utils";

type Sort = "featured" | "low" | "high" | "new";

export function ShopView({ category }: { category?: Category }) {
  const [color, setColor] = useState<string | null>(null);
  const [occasion, setOccasion] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("featured");
  const [showFilters, setShowFilters] = useState(false);

  const base = category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;

  const colors = useMemo(() => [...new Set(base.flatMap((p) => p.colors))], [base]);
  const occasions = useMemo(() => [...new Set(base.map((p) => p.occasion))], [base]);

  const items = useMemo(() => {
    let list = base.filter(
      (p) => (!color || p.colors.includes(color)) && (!occasion || p.occasion === occasion),
    );
    list = [...list];
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "new") list.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    return list;
  }, [base, color, occasion, sort]);

  const cat = CATEGORIES.find((c) => c.slug === category);

  return (
    <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
      {/* header */}
      <div className="border-b border-border py-12 lg:py-16">
        <p className="eyebrow">{cat ? cat.blurb : "The full edit"}</p>
        <h1 className="display mt-3 text-5xl text-ivory lg:text-7xl">{cat ? cat.label : "Shop All"}</h1>
      </div>

      {/* category tabs */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border py-5">
        <a href="/shop" className={cn("eyebrow hover:!text-gold", !category ? "!text-gold" : "!text-muted-foreground")}>
          All
        </a>
        {CATEGORIES.map((c) => (
          <a
            key={c.slug}
            href={`/shop/${c.slug}`}
            className={cn("eyebrow hover:!text-gold", category === c.slug ? "!text-gold" : "!text-muted-foreground")}
          >
            {c.label}
          </a>
        ))}
      </div>

      {/* toolbar */}
      <div className="flex items-center justify-between gap-4 py-6">
        <button onClick={() => setShowFilters((v) => !v)} className="eyebrow inline-flex items-center gap-2 !text-ivory hover:!text-gold">
          <SlidersHorizontal className="size-3.5" /> Filter
        </button>
        <div className="flex items-center gap-3">
          <span className="eyebrow !text-muted-foreground">{items.length} pieces</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="eyebrow cursor-pointer border-b border-border bg-transparent py-1 !text-ivory outline-none"
          >
            <option value="featured">Featured</option>
            <option value="new">Newest</option>
            <option value="low">Price · Low</option>
            <option value="high">Price · High</option>
          </select>
        </div>
      </div>

      {/* filter panel */}
      {showFilters && (
        <div className="grid gap-8 border-y border-border py-8 sm:grid-cols-2">
          <FilterGroup label="Colour" options={colors} value={color} onChange={setColor} />
          <FilterGroup label="Occasion" options={occasions} value={occasion} onChange={setOccasion} />
        </div>
      )}

      {/* grid */}
      <div className="grid grid-cols-2 gap-x-5 gap-y-12 py-12 lg:grid-cols-4">
        {items.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 4} />
        ))}
      </div>
      {items.length === 0 && (
        <p className="py-24 text-center font-serif text-2xl font-light text-muted-foreground">
          Nothing matches that filter.
        </p>
      )}
    </div>
  );
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string | null;
  onChange: (v: string | null) => void;
}) {
  return (
    <div>
      <p className="eyebrow !text-muted-foreground">{label}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Chip active={!value} onClick={() => onChange(null)}>All</Chip>
        {options.map((o) => (
          <Chip key={o} active={value === o} onClick={() => onChange(o)}>
            {o}
          </Chip>
        ))}
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "border px-4 py-2 text-xs tracking-wide transition-colors",
        active ? "border-gold bg-gold text-background" : "border-border text-ivory/80 hover:border-gold hover:text-gold",
      )}
    >
      {children}
    </button>
  );
}
