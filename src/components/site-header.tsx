"use client";

import Link from "next/link";
import { Search, Heart, User, ShoppingBag, Menu, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { CurrencySwitch } from "./currency-switch";
import { CATEGORIES } from "@/lib/data";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/shop/outfits", label: "Outfits" },
  { href: "/stylist", label: "AI Stylist" },
  { href: "/about", label: "House" },
];

export function SiteHeader() {
  const count = useStore((s) => s.cart.reduce((n, l) => n + l.qty, 0));
  const setCartOpen = useStore((s) => s.setCartOpen);
  const hydrated = useHydrated();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      {/* announcement */}
      <div className="border-b border-border bg-background">
        <p className="eyebrow !text-[0.6rem] py-2 text-center !text-muted-foreground">
          Complimentary shipping &amp; returns · Styled by AI, finished by you
        </p>
      </div>

      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 lg:px-10">
        {/* left: mobile menu + nav */}
        <div className="flex flex-1 items-center gap-7">
          <MobileMenu />
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="eyebrow link-underline !text-ivory hover:!text-gold">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* center: wordmark */}
        <Link href="/" className="shrink-0">
          <span className="font-serif text-2xl font-light tracking-[0.3em] text-ivory lg:text-3xl">
            ATELIER
          </span>
        </Link>

        {/* right: actions */}
        <div className="flex flex-1 items-center justify-end gap-4 lg:gap-5">
          <CurrencySwitch />
          <Link href="/search" aria-label="Search" className="hover:text-gold">
            <Search className="size-[18px]" />
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className="hidden hover:text-gold sm:block">
            <Heart className="size-[18px]" />
          </Link>
          <Link href="/account" aria-label="Account" className="hidden hover:text-gold sm:block">
            <User className="size-[18px]" />
          </Link>
          <button onClick={() => setCartOpen(true)} aria-label="Bag" className="relative hover:text-gold">
            <ShoppingBag className="size-[18px]" />
            {hydrated && count > 0 && (
              <span className="absolute -right-2 -top-2 grid size-4 place-items-center bg-gold text-[0.6rem] text-background">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger aria-label="Menu" className="lg:hidden">
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-80 border-r border-border bg-background p-0">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav className="flex flex-col px-6 pt-10">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="font-serif text-3xl font-light text-ivory border-b border-border py-4 hover:text-gold">
              {n.label}
            </Link>
          ))}
          <p className="eyebrow mt-8 mb-3 !text-muted-foreground">Categories</p>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/shop/${c.slug}`} className="py-2 text-sm text-muted-foreground hover:text-gold">
              {c.label}
            </Link>
          ))}
          <Link href="/stylist" className="eyebrow mt-8 inline-flex items-center gap-2 bg-gold px-4 py-3 !text-background">
            <Sparkles className="size-3" /> Open AI Stylist
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
