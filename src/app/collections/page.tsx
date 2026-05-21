import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/mock-data";

const COLLECTIONS = [
  { slug: "evening", title: "The Evening Edit", desc: "Sculpted silhouettes for after dark.", img: products[4].images[0] },
  { slug: "everyday", title: "Everyday Architecture", desc: "Workhorse pieces, quietly refined.", img: products[0].images[0] },
  { slug: "travel", title: "Voyage", desc: "Built for borders.", img: products[2].images[0] },
];

export default function CollectionsPage() {
  return (
    <div className="container py-12">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Collections</p>
      <h1 className="mt-3 text-4xl md:text-5xl font-display tracking-tight">Curated Stories</h1>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {COLLECTIONS.map((c) => (
          <Link
            key={c.slug}
            href={`/collections/${c.slug}`}
            className="group relative aspect-[3/4] overflow-hidden bg-muted"
          >
            <Image
              src={c.img}
              alt={c.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 p-6 text-white">
              <h2 className="font-display text-2xl">{c.title}</h2>
              <p className="text-sm mt-2 opacity-90">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
