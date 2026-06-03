import Link from "next/link";
import { getProductById } from "@/lib/data";
import { ProductImage } from "@/components/product-image";
import { Price } from "@/components/price";

const ORDERS = [
  { id: "ATL-20418", date: "12 May 2026", status: "In transit", items: ["p1", "p4"], total: 1770 },
  { id: "ATL-19330", date: "28 Mar 2026", status: "Delivered", items: ["p2"], total: 1850 },
  { id: "ATL-18877", date: "09 Feb 2026", status: "Delivered", items: ["p5", "p7"], total: 2940 },
  { id: "ATL-17654", date: "21 Dec 2025", status: "Delivered", items: ["p8"], total: 320 },
];

export default function OrdersPage() {
  return (
    <div>
      <h2 className="font-serif text-3xl font-light text-ivory">Order history</h2>

      <div className="mt-8 space-y-5">
        {ORDERS.map((o) => {
          const products = o.items.map(getProductById).filter(Boolean);
          return (
            <div key={o.id} className="border border-border bg-card/40 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-1">
                  <div>
                    <p className="eyebrow !text-muted-foreground">Order</p>
                    <p className="text-sm text-ivory">#{o.id}</p>
                  </div>
                  <div>
                    <p className="eyebrow !text-muted-foreground">Placed</p>
                    <p className="text-sm text-ivory">{o.date}</p>
                  </div>
                  <div>
                    <p className="eyebrow !text-muted-foreground">Total</p>
                    <Price usd={o.total} className="text-sm text-ivory" />
                  </div>
                </div>
                <span className={`eyebrow ${o.status === "In transit" ? "!text-gold" : "!text-muted-foreground"}`}>
                  {o.status}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="flex gap-3">
                  {products.map((p) => (
                    <Link key={p!.id} href={`/product/${p!.slug}`} className="relative aspect-[3/4] w-14">
                      <ProductImage src={p!.image} alt={p!.title} tone={p!.tone} glyph={p!.brand[0]} sizes="56px" />
                    </Link>
                  ))}
                </div>
                <Link href={`/product/${products[0]!.slug}`} className="eyebrow link-underline shrink-0 !text-muted-foreground hover:!text-gold">
                  View details
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
