"use client";

import { useStore } from "@/lib/store";
import type { Currency } from "@/lib/types";
import { useHydrated } from "@/lib/use-hydrated";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const OPTIONS: Currency[] = ["USD", "EUR", "GBP"];

export function CurrencySwitch() {
  const currency = useStore((s) => s.currency);
  const setCurrency = useStore((s) => s.setCurrency);
  const hydrated = useHydrated();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="eyebrow !text-muted-foreground transition-colors hover:!text-gold">
        {hydrated ? currency : "USD"}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-24 rounded-none">
        {OPTIONS.map((c) => (
          <DropdownMenuItem
            key={c}
            onClick={() => setCurrency(c)}
            className="eyebrow !text-foreground rounded-none data-[highlighted]:!text-gold"
          >
            {c}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
