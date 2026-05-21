import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { connectDB, isDBConfigured } from "@/lib/db";
import { ProductModel } from "@/models/Product";
import { getProductBySlug, getRelated } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { ProductCard } from "@/components/product/product-card";
import { AddToCart } from "@/components/product/add-to-cart";
import { SizeGuideButton } from "@/components/product/size-guide-button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Product } from "@/types";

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

export default async function PDPPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let product: Product | null = null;

  if (isDBConfigured()) {
    try {
      await connectDB();
      const doc = await ProductModel.findOne({ slug }).lean();
      if (doc) product = normalizeDoc(doc as Record<string, unknown>);
    } catch {
      product = getProductBySlug(slug) ?? null;
    }
  } else {
    product = getProductBySlug(slug) ?? null;
  }

  if (!product) notFound();

  const related = getRelated(slug);
  const d = product.dimensions;

  return (
    <div className="container py-10">
      <nav className="text-xs uppercase tracking-widest text-muted-foreground mb-8">
        <Link href="/shop">Shop</Link> / <span>{product.category}</span> /{" "}
        <span className="text-foreground">{product.title}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4">
          {product.images.map((src, i) => (
            <div key={i} className="relative aspect-[4/5] overflow-hidden bg-muted">
              <Image
                src={src}
                alt={`${product!.title} ${i + 1}`}
                fill
                priority={i === 0}
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start space-y-6">
          <div className="flex gap-2">
            {product.isNew && <Badge>New</Badge>}
            <Badge variant="outline">{product.category}</Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-display tracking-tight">{product.title}</h1>
          <p className="text-2xl tabular-nums">{formatPrice(product.price, product.currency)}</p>
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Colour</p>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <div key={c.name} className="flex flex-col items-center gap-1" title={c.name}>
                  <span
                    className="h-9 w-9 rounded-full border-2 border-background ring-1 ring-border"
                    style={{ background: c.hex }}
                  />
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {c.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <AddToCart product={product} />
          <SizeGuideButton product={product} />

          <Separator />

          <dl className="text-sm space-y-3">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Material</dt>
              <dd>{product.material}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Dimensions</dt>
              <dd>
                {d.width} × {d.height} × {d.depth} {d.unit}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Capacity</dt>
              <dd>{product.capacity} L</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Fits</dt>
              <dd className="text-right max-w-[60%]">{product.fits.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="mt-24">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">You may also like</p>
        <h2 className="mt-3 text-3xl font-display tracking-tight">Curated for this piece</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
