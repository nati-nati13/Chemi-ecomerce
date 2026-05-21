import Link from "next/link";
import Image from "next/image";
import { Sparkles, Camera, Ruler, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import { getFeatured, products } from "@/lib/mock-data";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI Stylist",
    desc: "Describe your moment. Receive a curated bag for it.",
    href: "/stylist",
  },
  {
    icon: Camera,
    title: "Visual Search",
    desc: "Upload a photo. We find the closest match in our atelier.",
    href: "/search/visual",
  },
  {
    icon: Ruler,
    title: "Smart Size Guide",
    desc: "Tell us what you carry. We choose the right silhouette.",
    href: "/size-guide",
  },
  {
    icon: Brain,
    title: "Personal Curation",
    desc: "Each visit refines what we show you.",
    href: "/shop",
  },
];

export default function HomePage() {
  const featured = getFeatured();
  const editorial = products.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative -mt-16 h-[92vh] min-h-[640px] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=1920&q=80"
          alt=""
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-background" />
        <div className="container relative z-10 flex h-full flex-col justify-end pb-24 text-white">
          <p className="text-xs uppercase tracking-[0.3em] opacity-80">Spring Edition</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
            Bags chosen the way they should be — with intention.
          </h1>
          <p className="mt-6 max-w-xl text-base opacity-90">
            An atelier guided by AI. Tell us how you live; we'll find the bag that lives with you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-white text-black hover:bg-white/90">
              <Link href="/shop">Discover the Collection</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-black"
            >
              <Link href="/stylist">Speak to the Stylist</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section className="container py-24">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Intelligence, embedded</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-display tracking-tight">
            Four ways AI works for your wardrobe.
          </h2>
        </div>
        <div className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4 overflow-hidden">
          {FEATURES.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="group bg-background p-8 transition-colors hover:bg-muted/40"
            >
              <f.icon className="h-6 w-6 stroke-[1.2]" />
              <h3 className="mt-6 text-lg font-display">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              <span className="mt-6 inline-block text-xs uppercase tracking-widest underline-offset-4 group-hover:underline">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container pb-24">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Featured</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-display tracking-tight">
              The atelier's current favourites.
            </h2>
          </div>
          <Button asChild variant="link">
            <Link href="/shop">View all</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Editorial */}
      <section className="bg-muted/30 py-24">
        <div className="container">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={editorial[0].images[0]}
                alt={editorial[0].title}
                fill
                className="object-cover"
              />
            </div>
            <div className="max-w-md">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                The Noir Edit
              </p>
              <h2 className="mt-3 text-4xl md:text-5xl font-display tracking-tight">
                A modern silhouette, quietly engineered.
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Our most-requested tote, refined this season with a sculpted base and brass
                feet. Italian calfskin, hand-finished edges, made to last decades.
              </p>
              <Button asChild className="mt-8">
                <Link href={`/shop/${editorial[0].slug}`}>See the piece</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AI CTA */}
      <section className="container py-24 text-center">
        <Sparkles className="mx-auto h-7 w-7 stroke-[1.2]" />
        <h2 className="mt-6 max-w-2xl mx-auto text-4xl md:text-5xl font-display tracking-tight text-balance">
          Not sure which bag is yours? Let our AI stylist help.
        </h2>
        <p className="mt-4 max-w-lg mx-auto text-muted-foreground">
          Describe your lifestyle, style, or moment. We'll suggest pieces that fit — not just
          aesthetically, but practically.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/stylist">Open the Stylist</Link>
        </Button>
      </section>
    </div>
  );
}
