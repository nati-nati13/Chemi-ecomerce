"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";

export function StylistFab() {
  const pathname = usePathname();
  if (pathname?.startsWith("/stylist")) return null;

  return (
    <Link
      href="/stylist"
      className="group fixed bottom-6 right-6 z-30 flex items-center gap-3 border border-gold/40 bg-background/80 px-5 py-3.5 backdrop-blur-md transition-all hover:border-gold hover:bg-card"
    >
      <Sparkles className="size-4 text-gold transition-transform group-hover:rotate-12" />
      <span className="eyebrow !text-ivory">Ask the Stylist</span>
    </Link>
  );
}
