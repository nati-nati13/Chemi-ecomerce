"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

interface Code {
  code: string;
  type: "Percentage" | "Fixed";
  value: string;
  uses: string;
  expiry: string;
  active: boolean;
}

const INITIAL: Code[] = [
  { code: "ATELIER10", type: "Percentage", value: "10%", uses: "142 / ∞", expiry: "31 Dec 2026", active: true },
  { code: "VIP20", type: "Percentage", value: "20%", uses: "38 / 200", expiry: "30 Sep 2026", active: true },
  { code: "WELCOME", type: "Fixed", value: "$50", uses: "510 / ∞", expiry: "No expiry", active: true },
  { code: "SUMMER25", type: "Percentage", value: "25%", uses: "300 / 300", expiry: "31 Aug 2025", active: false },
];

export default function AdminDiscounts() {
  const [codes] = useState(INITIAL);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <span className="eyebrow">Promotions</span>
          <h1 className="font-serif text-4xl font-light text-ivory">Discount codes</h1>
        </div>
        <button onClick={() => toast("New code form (mock)")} className="eyebrow inline-flex items-center gap-2 bg-gold px-5 py-3 !text-background hover:bg-gold-light">
          <Plus className="size-4" /> New code
        </button>
      </div>

      <div className="overflow-x-auto border border-border bg-card/40">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-5 py-4 font-normal">Code</th>
              <th className="px-5 py-4 font-normal">Type</th>
              <th className="px-5 py-4 font-normal">Value</th>
              <th className="px-5 py-4 font-normal">Uses</th>
              <th className="px-5 py-4 font-normal">Expiry</th>
              <th className="px-5 py-4 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {codes.map((c) => (
              <tr key={c.code} className="border-b border-border/50 hover:bg-secondary/40">
                <td className="px-5 py-4 font-mono tracking-wider text-gold">{c.code}</td>
                <td className="px-5 py-4 text-muted-foreground">{c.type}</td>
                <td className="px-5 py-4 text-ivory">{c.value}</td>
                <td className="px-5 py-4 text-muted-foreground">{c.uses}</td>
                <td className="px-5 py-4 text-muted-foreground">{c.expiry}</td>
                <td className="px-5 py-4">
                  <span className={`eyebrow ${c.active ? "!text-gold" : "!text-muted-foreground"}`}>
                    {c.active ? "Active" : "Expired"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
