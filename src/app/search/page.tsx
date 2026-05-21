import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/mock-data";
import { ProductCard } from "@/components/product/product-card";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const term = (q || "").toLowerCase().trim();
  const matches = term
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.tags.some((t) => t.includes(term)) ||
          p.category.toLowerCase().includes(term),
      )
    : [];

  return (
    <div className="container py-12 max-w-5xl">
      <h1 className="text-4xl font-display tracking-tight">Search</h1>
      <form className="mt-6 flex gap-2 max-w-xl" action="/search">
        <Input name="q" defaultValue={q} placeholder="Search bags, materials, occasions..." />
        <Button type="submit" size="icon">
          <Search className="h-4 w-4" />
        </Button>
      </form>
      <p className="mt-2 text-xs text-muted-foreground">
        Or try the <Link href="/search/visual" className="underline">Visual Search</Link>.
      </p>

      {term && (
        <div className="mt-12">
          <p className="text-sm text-muted-foreground mb-6">
            {matches.length} result{matches.length !== 1 && "s"} for "{q}"
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
