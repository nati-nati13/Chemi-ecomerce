"use client";

import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/currency";
import { useHydrated } from "@/lib/use-hydrated";

export function Price({ usd, className }: { usd: number; className?: string }) {
  const currency = useStore((s) => s.currency);
  const hydrated = useHydrated();
  // avoid SSR/CSR mismatch: render USD until store rehydrates
  return <span className={className}>{formatPrice(usd, hydrated ? currency : "USD")}</span>;
}
