import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";
import { CATEGORIES, PRODUCTS, LOOKS } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { LookCard } from "@/components/look-card";

export default function HomePage() {
  const fresh = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const featured = PRODUCTS.slice(0, 4);

  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "linear-gradient(155deg, #2a2118, #0e0c0a 60%)" }}
        />
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=80&auto=format&fit=crop"
          alt=""
          fill
          priority
          className="object-cover object-top opacity-55"
        />
        <div className="vignette absolute inset-0" />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-20 lg:px-10 lg:pb-28">
          <p className="eyebrow reveal-up">Autumn / Winter — The AI Atelier</p>
          <h1
            className="display reveal-up mt-5 max-w-4xl text-[3.4rem] text-ivory sm:text-[5rem] lg:text-[6.5rem]"
            style={{ animationDelay: "0.1s" }}
          >
            Dressed by intuition,<br />
            <span className="text-gold">refined by intelligence.</span>
          </h1>
          <p
            className="reveal-up mt-6 max-w-md text-base leading-relaxed text-ivory/75"
            style={{ animationDelay: "0.2s" }}
          >
            A quiet-luxury wardrobe, curated for you. Tell our AI stylist the occasion —
            receive a complete look in seconds.
          </p>
          <div className="reveal-up mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.3s" }}>
            <Link href="/shop" className="eyebrow bg-ivory px-8 py-4 !text-background transition-colors hover:bg-gold">
              Explore the edit
            </Link>
            <Link href="/stylist" className="eyebrow group inline-flex items-center gap-2 border border-ivory/30 px-8 py-4 !text-ivory transition-colors hover:border-gold hover:!text-gold">
              <Sparkles className="size-3.5" /> Style me
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── CATEGORY STRIP ───────────── */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/shop/${c.slug}`}
              className="group border-r border-border px-6 py-10 text-center transition-colors last:border-r-0 hover:bg-card"
            >
              <h3 className="font-serif text-2xl font-light text-ivory transition-colors group-hover:text-gold">
                {c.label}
              </h3>
              <p className="eyebrow mt-2 !text-[0.6rem] !text-muted-foreground">{c.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────────── NEW ARRIVALS ───────────── */}
      <Section eyebrow="Just arrived" title="New this week" href="/shop" cta="View all">
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {fresh.concat(featured).slice(0, 4).map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 2} />
          ))}
        </div>
      </Section>

      {/* ───────────── AI STYLIST BAND ───────────── */}
      <section className="relative overflow-hidden border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
          <div>
            <span className="eyebrow inline-flex items-center gap-2">
              <Sparkles className="size-3.5" /> Your private stylist
            </span>
            <h2 className="display mt-5 text-5xl text-ivory lg:text-6xl">
              Describe the moment.<br />Receive the look.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              Upload a photo or tell us the occasion. The ATELIER stylist composes a complete
              outfit — dress, bag, shoes, the final gesture — with the reasoning behind every choice.
            </p>
            <Link href="/stylist" className="eyebrow group mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 text-gold">
              Open the stylist <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* faux chat preview */}
          <div className="border border-border bg-background/60 p-6 backdrop-blur-sm">
            <p className="eyebrow !text-muted-foreground">ATELIER Stylist</p>
            <div className="mt-5 space-y-4">
              <div className="ml-auto max-w-[80%] bg-secondary px-4 py-3 text-sm text-ivory">
                A gallery opening Friday — quiet, not loud.
              </div>
              <div className="max-w-[85%] border border-border bg-card px-4 py-3 text-sm leading-relaxed text-ivory/90">
                <span className="text-gold">Understood.</span> The Silk Column Dress in Black, the
                Mini Crossbody to keep it unfussy, and the Gold Signature Cuff as the single point of
                light. Shall I add the look to your bag?
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2 border border-border px-4 py-3 text-sm text-muted-foreground">
              <span>Add an occasion…</span>
              <Sparkles className="ml-auto size-4 text-gold" />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── CURATED LOOKS ───────────── */}
      <Section eyebrow="Composed for you" title="Curated looks" href="/stylist" cta="Generate yours">
        <div className="grid gap-6 lg:grid-cols-3">
          {LOOKS.map((l) => (
            <LookCard key={l.id} look={l} />
          ))}
        </div>
      </Section>

      {/* ───────────── STORY ───────────── */}
      <section className="mx-auto max-w-3xl px-5 py-24 text-center lg:px-10">
        <span className="eyebrow">The house</span>
        <p className="display mt-6 text-3xl font-light leading-tight text-ivory lg:text-4xl">
          We believe in fewer, finer things — and in technology that serves taste rather than
          replacing it. ATELIER is a wardrobe of intention, composed with intelligence.
        </p>
        <Link href="/about" className="eyebrow link-underline mt-8 inline-block text-gold">
          Read our philosophy
        </Link>
      </section>
    </>
  );
}

function Section({
  eyebrow,
  title,
  href,
  cta,
  children,
}: {
  eyebrow: string;
  title: string;
  href: string;
  cta: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 lg:px-10 lg:py-24">
      <div className="mb-12 flex items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="display mt-2 text-4xl text-ivory lg:text-5xl">{title}</h2>
        </div>
        <Link href={href} className="eyebrow link-underline shrink-0 !text-muted-foreground hover:!text-gold">
          {cta}
        </Link>
      </div>
      {children}
    </section>
  );
}
