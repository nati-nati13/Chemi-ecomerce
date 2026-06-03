import { convert } from "./currency";
import type { Currency } from "./types";

const FREE_SHIP_USD = 500;
const SHIP_USD = 25;

// EU VAT 21 %
const VAT: Partial<Record<Currency, number>> = { EUR: 0.21 };

export function calcOrder(subtotalUsd: number, discountUsd: number, currency: Currency) {
  const afterDiscount = subtotalUsd - discountUsd;
  const shippingUsd = afterDiscount >= FREE_SHIP_USD ? 0 : SHIP_USD;
  const vatRate = VAT[currency] ?? 0;
  const vatAmount = convert(afterDiscount, currency) * vatRate;
  const totalUsd = afterDiscount + shippingUsd;

  return {
    subtotalUsd,
    discountUsd,
    shippingUsd,
    vatAmount,         // in display currency
    totalUsd,
    displayTotal: convert(totalUsd, currency) + vatAmount,
  };
}
