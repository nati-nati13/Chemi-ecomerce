import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Sparkles, Star } from "lucide-react";
import { getProduct, PRODUCTS } from "@/lib/data";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/product-card";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p ? `${p.title} — ${p.brand}` : "Product" };
}

// mock reviews + AI summary (Phase 5 generates aiSummary live)
const REVIEWS = [
  { name: "Camille R.", rating: 5, body: "The drape is extraordinary. Worth every penny." },
  { name: "Noor A.", rating: 5, body: "Quietly perfect — exactly the restraint I wanted." },
  { name: "Eleni V.", rating: 4, body: "Runs slightly long; sized down and it's flawless." },
];

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const complete = PRODUCTS.filter((p) => p.category !== product.category).slice(0, 3);
  const avg = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1);

  return (
    <>
      {/* breadcrumb */}
      <nav className="mx-auto max-w-[1400px] px-5 pt-6 text-xs text-muted-foreground lg:px-10">
        <a href="/shop" className="hover:text-gold">Shop</a>
        <span className="mx-2">/</span>
        <a href={`/shop/${product.category}`} className="capitalize hover:text-gold">{product.category}</a>
        <span className="mx-2">/</span>
        <span className="text-ivory/70">{product.title}</span>
      </nav>

      <ProductDetail product={product} />

      {/* COMPLETE THE LOOK — AI */}
      <section className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-[1400px] px-5 py-20 lg:px-10">
          <span className="eyebrow inline-flex items-center gap-2">
            <Sparkles className="size-3.5" /> AI · Complete the look
          </span>
          <h2 className="display mt-3 text-4xl text-ivory lg:text-5xl">Styled to go with it</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3">
            {complete.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS + AI SUMMARY */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="eyebrow">Reviews</span>
            <div className="mt-4 flex items-center gap-3">
              <span className="display text-5xl text-ivory">{avg}</span>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" />
                ))}
              </div>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{REVIEWS.length} reviews</p>

            <div className="mt-6 border border-gold/30 bg-card/50 p-5">
              <span className="eyebrow inline-flex items-center gap-2"><Sparkles className="size-3" /> AI summary</span>
              <p className="mt-3 text-sm leading-relaxed text-ivory/85">
                Reviewers consistently praise the <span className="text-gold">drape and restraint</span>.
                A few note it runs long — consider sizing down. Overall: a quiet, high-confidence piece.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {REVIEWS.map((r) => (
              <div key={r.name} className="border-b border-border pb-6">
                <div className="flex items-center justify-between">
                  <p className="font-serif text-lg text-ivory">{r.name}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-5 pb-24 lg:px-10">
          <h2 className="display mb-10 text-3xl text-ivory lg:text-4xl">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
