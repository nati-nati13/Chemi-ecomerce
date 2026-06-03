"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingBag, Boxes, Ticket, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes },
  { href: "/admin/discounts", label: "Discounts", icon: Ticket },
  { href: "/admin/customers", label: "Customers", icon: Users },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-border px-3 py-3 lg:flex-col lg:gap-0 lg:border-b-0 lg:px-3 lg:py-4">
      {LINKS.map((l) => {
        const active = pathname === l.href;
        const Icon = l.icon;
        return (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              "flex items-center gap-3 whitespace-nowrap px-3 py-2.5 text-sm transition-colors",
              active ? "bg-secondary text-gold" : "text-muted-foreground hover:text-ivory",
            )}
          >
            <Icon className="size-4" /> {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
