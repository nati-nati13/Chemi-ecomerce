import { products } from "@/lib/mock-data";
import { ProductCard } from "@/components/product/product-card";

const MAP: Record<string, { title: string; desc: string; filter: (p: any) => boolean }> = {
  evening: {
    title: "The Evening Edit",
    desc: "Sculpted silhouettes for after dark.",
    filter: (p) => p.occasion.some((o: string) => ["evening", "special", "gala"].includes(o)),
  },
  everyday: {
    title: "Everyday Architecture",
    desc: "Workhorse pieces, quietly refined.",
    filter: (p) => p.occasion.includes("everyday") || p.occasion.includes("work"),
  },
  travel: {
    title: "Voyage",
    desc: "Built for borders.",
    filter: (p) => p.occasion.some((o: string) => ["travel", "weekend"].includes(o)),
  },
};

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = MAP[slug] || { title: "Collection", desc: "", filter: () => true };
  const items = products.filter(collection.filter);

  return (
    <div className="container py-12">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Collection</p>
      <h1 className="mt-3 text-4xl md:text-5xl font-display tracking-tight">{collection.title}</h1>
      <p className="mt-3 text-muted-foreground max-w-xl">{collection.desc}</p>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
