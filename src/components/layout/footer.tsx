import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 max-w-md">
          <p className="font-display text-2xl tracking-tight">Maison Noir</p>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Quietly intelligent luxury. Each piece curated for the way you actually live —
            informed by AI, finished by hand.
          </p>
          <form className="mt-6 flex gap-2 max-w-sm" action="#">
            <Input type="email" placeholder="Your email" aria-label="Email for newsletter" />
            <Button type="submit" variant="outline">
              Subscribe
            </Button>
          </form>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/shop?category=Tote">Totes</Link></li>
            <li><Link href="/shop?category=Crossbody">Crossbody</Link></li>
            <li><Link href="/shop?category=Clutch">Clutches</Link></li>
            <li><Link href="/shop?category=Weekender">Weekenders</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">House</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/care">Care</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/account">Account</Link></li>
          </ul>
        </div>
      </div>
      <Separator />
      <div className="container py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Maison Noir. All rights reserved.</p>
        <p>Crafted with intelligence in mind.</p>
      </div>
    </footer>
  );
}
