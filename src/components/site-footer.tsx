import Link from "next/link";

const COLS = [
  {
    title: "Shop",
    links: [
      ["Dresses", "/shop/dresses"],
      ["Bags", "/shop/bags"],
      ["Shoes", "/shop/shoes"],
      ["Accessories", "/shop/accessories"],
      ["Outfits", "/shop/outfits"],
    ],
  },
  {
    title: "House",
    links: [
      ["About ATELIER", "/about"],
      ["The AI Stylist", "/stylist"],
      ["Shipping", "/shipping"],
      ["Returns", "/returns"],
    ],
  },
  {
    title: "Account",
    links: [
      ["Sign in", "/login"],
      ["Create account", "/register"],
      ["Orders", "/account/orders"],
      ["Wishlist", "/wishlist"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-24 border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <span className="font-serif text-3xl font-light tracking-[0.3em] text-ivory">ATELIER</span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              AI-assisted styling for a considered wardrobe. Curated edits, personalised looks,
              and your own stylist — always on.
            </p>
            <form className="mt-6 flex max-w-sm border-b border-border">
              <input
                type="email"
                placeholder="Email for the newsletter"
                className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
              />
              <button className="eyebrow text-gold hover:text-gold-light">Join</button>
            </form>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow !text-muted-foreground">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-ivory/80 transition-colors hover:text-gold">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} ATELIER. All rights reserved.</p>
          <p className="tracked text-[0.6rem]">Quiet Luxury · Styled by AI</p>
        </div>
      </div>
    </footer>
  );
}
