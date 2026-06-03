import type { Currency } from "./types";

// static display rates (Phase 4 wires live FX + Stripe presentment currencies)
export const RATES: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
};

export const SYMBOLS: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
};

// EU VAT applies to EUR pricing per business rules
export const VAT_RATE: Partial<Record<Currency, number>> = {
  EUR: 0.21,
};

export function convert(usd: number, currency: Currency): number {
  return Math.round(usd * RATES[currency]);
}

/** Format a raw amount that is ALREADY in the target currency. */
export function formatAmount(amount: number, currency: Currency): string {
  return `${SYMBOLS[currency]}${Math.round(amount).toLocaleString("en-US")}`;
}

/** Convert a USD base price then format. */
export function formatPrice(usd: number, currency: Currency): string {
  return formatAmount(convert(usd, currency), currency);
}

export function vatFor(usd: number, currency: Currency): number {
  const rate = VAT_RATE[currency] ?? 0;
  return convert(usd, currency) * rate;
}
