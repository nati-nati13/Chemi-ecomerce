import Link from "next/link";
import { Package, Heart, Sparkles, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Price } from "@/components/price";

export default function AccountOverview() {
  const recs = PRODUCTS.slice(2, 6);

  return (
    <div className="space-y-14">
      {/* stats */}
      <div className="grid gap-px border border-border bg-border sm:grid-cols-3">
        {[
          { icon: Package, label: "Orders", value: "4" },
          { icon: Heart, label: "Wishlist", value: "—" },
          { icon: Sparkles, label: "Saved looks", value: "—" },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-card px-6 py-7">
            <Icon className="size-4 text-gold" />
            <p className="display mt-4 text-3xl text-ivory">{value}</p>
            <p className="eyebrow mt-1 !text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {/* recent order */}
      <div>
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-serif text-2xl font-light text-ivory">Recent order</h2>
          <Link href="/account/orders" className="eyebrow link-underline !text-muted-foreground hover:!text-gold">All orders</Link>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border border-border bg-card/40 p-5">
          <div>
            <p className="eyebrow !text-muted-foreground">#ATL-20418</p>
            <p className="mt-1 font-serif text-lg text-ivory">Silk Column Dress + 1 more</p>
            <p className="mt-1 text-xs text-gold">In transit · arrives Thu</p>
          </div>
          <Price usd={1610} className="font-serif text-xl text-ivory" />
        </div>
      </div>

      {/* AI style snapshot */}
      <div className="border border-gold/30 bg-card/50 p-7">
        <span className="eyebrow inline-flex items-center gap-2"><Sparkles className="size-3.5" /> Your style, per the AI</span>
        <p className="mt-4 font-serif text-2xl font-light leading-snug text-ivory">
          "Quiet, tonal, and tailored — you gravitate to bone, camel, and black, with a single gold accent."
        </p>
        <Link href="/account/style" className="eyebrow group mt-5 inline-flex items-center gap-2 text-gold">
          Refine your style profile <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* recommendations */}
      <div>
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-serif text-2xl font-light text-ivory">Chosen for you</h2>
          <span className="eyebrow inline-flex items-center gap-1.5 !text-muted-foreground"><Sparkles className="size-3" /> AI</span>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {recs.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
