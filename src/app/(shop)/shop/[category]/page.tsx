import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ShopView } from "@/components/shop-view";
import { CATEGORIES, LOOKS } from "@/lib/data";
import { LookCard } from "@/components/look-card";
import type { Category } from "@/lib/types";

const SLUGS = CATEGORIES.map((c) => c.slug);

export function generateStaticParams() {
  return SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  return { title: cat?.label ?? "Shop" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!SLUGS.includes(category as Category)) notFound();

  // Outfits category surfaces curated looks instead of single products
  if (category === "outfits") {
    return (
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="border-b border-border py-12 lg:py-16">
          <p className="eyebrow">Complete looks</p>
          <h1 className="display mt-3 text-5xl text-ivory lg:text-7xl">Outfits</h1>
        </div>
        <div className="grid gap-6 py-12 lg:grid-cols-3">
          {LOOKS.map((l) => (
            <LookCard key={l.id} look={l} />
          ))}
        </div>
      </div>
    );
  }

  return <ShopView category={category as Category} />;
}
