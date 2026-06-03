"use client";

import { useEffect, useState } from "react";

/** True only after first client render — gates persisted-store reads to avoid hydration mismatch. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
