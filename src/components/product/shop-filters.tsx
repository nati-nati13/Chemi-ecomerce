"use client";
import * as React from "react";
import Link from "next/link";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface Props {
  categories: string[];
  occasions: string[];
  active: { category?: string; occasion?: string; sort?: string; q?: string };
}

export function ShopFilters({ categories, occasions, active }: Props) {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const buildHref = (key: string, val?: string) => {
    const p = new URLSearchParams(params.toString());
    if (val === undefined || p.get(key) === val) p.delete(key);
    else p.set(key, val);
    const qs = p.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  };

  return (
    <aside className="space-y-8 text-sm">
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Category</p>
        <ul className="space-y-1.5">
          <li>
            <Link
              href={buildHref("category")}
              className={cn("hover:underline", !active.category && "font-medium")}
            >
              All
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c}>
              <Link
                href={buildHref("category", c)}
                className={cn("hover:underline", active.category === c && "font-medium")}
              >
                {c}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Occasion</p>
        <ul className="space-y-1.5">
          {occasions.map((o) => (
            <li key={o}>
              <Link
                href={buildHref("occasion", o)}
                className={cn(
                  "capitalize hover:underline",
                  active.occasion === o && "font-medium",
                )}
              >
                {o}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Sort</p>
        <select
          defaultValue={active.sort || ""}
          onChange={(e) => router.push(buildHref("sort", e.target.value || undefined))}
          className="w-full h-10 border border-input bg-transparent px-2 text-sm rounded-sm"
        >
          <option value="">Recommended</option>
          <option value="new">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </aside>
  );
}
