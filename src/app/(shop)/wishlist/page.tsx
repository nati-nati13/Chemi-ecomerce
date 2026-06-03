"use client";

import Link from "next/link";
import { PRODUCTS, LOOKS } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { LookCard } from "@/components/look-card";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function WishlistPage() {
  const wishProducts = useStore((s) => s.wishProducts);
  const wishLooks = useStore((s) => s.wishLooks);
  const hydrated = useHydrated();

  const products = PRODUCTS.filter((p) => wishProducts.includes(p.id));
  const looks = LOOKS.filter((l) => wishLooks.includes(l.id));

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10 lg:py-20">
      <span className="eyebrow">Saved for later</span>
      <h1 className="display mt-3 text-5xl text-ivory lg:text-7xl">Wishlist</h1>

      <Tabs defaultValue="products" className="mt-10">
        <TabsList className="h-auto gap-6 rounded-none border-b border-border bg-transparent p-0">
          <TabsTrigger value="products" className="eyebrow rounded-none border-0 !bg-transparent px-0 pb-3 !shadow-none data-[state=active]:!text-gold">
            Products {hydrated && `(${products.length})`}
          </TabsTrigger>
          <TabsTrigger value="looks" className="eyebrow rounded-none border-0 !bg-transparent px-0 pb-3 !shadow-none data-[state=active]:!text-gold">
            Outfits {hydrated && `(${looks.length})`}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="mt-10">
          {!hydrated ? null : products.length === 0 ? (
            <Empty label="No saved products yet." />
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="looks" className="mt-10">
          {!hydrated ? null : looks.length === 0 ? (
            <Empty label="No saved outfits yet." />
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              {looks.map((l) => (
                <LookCard key={l.id} look={l} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Empty({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="font-serif text-3xl font-light text-muted-foreground">{label}</p>
      <Link href="/shop" className="eyebrow link-underline text-gold">Discover the edit</Link>
    </div>
  );
}
