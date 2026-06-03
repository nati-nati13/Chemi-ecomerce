"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/account", label: "Overview" },
  { href: "/account/orders", label: "Orders" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/account/style", label: "Style profile" },
  { href: "/account/settings", label: "Settings" },
];

export function AccountNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-x-6 gap-y-1 overflow-x-auto lg:flex-col lg:gap-0">
      {LINKS.map((l) => {
        const active = pathname === l.href;
        return (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "eyebrow whitespace-nowrap border-border py-3 lg:border-b lg:pl-3",
              active ? "!text-gold lg:border-l-2 lg:border-l-gold" : "!text-muted-foreground hover:!text-ivory",
            )}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
