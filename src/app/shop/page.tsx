import { products as mockProducts, categories, occasions } from "@/lib/mock-data";
import { connectDB, isDBConfigured } from "@/lib/db";
import { ProductModel } from "@/models/Product";
import { ProductCard } from "@/components/product/product-card";
import { ShopFilters } from "@/components/product/shop-filters";
import type { Product } from "@/types";

interface SP {
  category?: string;
  occasion?: string;
  sort?: string;
  q?: string;
}

function normalizeDoc(doc: Record<string, unknown>): Product {
  return {
    id: String(doc._id ?? doc.id ?? ""),
    slug: String(doc.slug ?? ""),
    title: String(doc.title ?? ""),
    description: String(doc.description ?? ""),
    price: Number(doc.price ?? 0),
    compareAt: doc.compareAt != null ? Number(doc.compareAt) : undefined,
    currency: (doc.currency as Product["currency"]) ?? "USD",
    images: (doc.images as string[]) ?? [],
    category: String(doc.category ?? ""),
    tags: (doc.tags as string[]) ?? [],
    colors: (doc.colors as Product["colors"]) ?? [],
    dimensions: (doc.dimensions as Product["dimensions"]) ?? {
      width: 0,
      height: 0,
      depth: 0,
      unit: "cm",
    },
    capacity: Number(doc.capacity ?? 0),
    occasion: (doc.occasion as string[]) ?? [],
    material: String(doc.material ?? ""),
    stock: Number(doc.stock ?? 0),
    fits: (doc.fits as string[]) ?? [],
    featured: Boolean(doc.featured),
    isNew: Boolean(doc.isNew),
  };
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;

  let list: Product[];

  if (isDBConfigured()) {
    try {
      await connectDB();
      const filter: Record<string, unknown> = {};
      if (sp.category) filter.category = sp.category;
      if (sp.occasion) filter.occasion = sp.occasion;
      if (sp.q) filter.$text = { $search: sp.q };

      const sortMap = {
        new: { createdAt: -1 as const },
        "price-asc": { price: 1 as const },
        "price-desc": { price: -1 as const },
      };
      const sortKey = sp.sort as keyof typeof sortMap | undefined;
      const sort = sortKey && sortKey in sortMap ? sortMap[sortKey] : { featured: -1 as const, createdAt: -1 as const };

      const docs = await ProductModel.find(filter).sort(sort).limit(60).lean();
      list = docs.map((d) => normalizeDoc(d as Record<string, unknown>));
    } catch {
      list = [...mockProducts];
    }
  } else {
    list = [...mockProducts];
    if (sp.category) list = list.filter((p) => p.category === sp.category);
    if (sp.occasion) list = list.filter((p) => p.occasion.includes(sp.occasion!));
    if (sp.q) {
      const q = sp.q.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q)),
      );
    }
    if (sp.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sp.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sp.sort === "new") list.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
  }

  return (
    <div className="container py-12">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Shop</p>
        <h1 className="mt-3 text-4xl md:text-5xl font-display tracking-tight">The Collection</h1>
        <p className="mt-2 text-muted-foreground">{list.length} pieces</p>
      </div>
      <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
        <ShopFilters categories={categories} occasions={occasions} active={sp} />
        {list.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-muted-foreground">No pieces match. Try fewer filters.</p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
