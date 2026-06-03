"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS } from "@/lib/data";

export default function AdminInventory() {
  const [stock, setStock] = useState<Record<string, number>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.stock])),
  );

  function adjust(id: string, delta: number) {
    setStock((s) => ({ ...s, [id]: Math.max(0, (s[id] ?? 0) + delta) }));
  }

  return (
    <div className="space-y-8">
      <div>
        <span className="eyebrow">Stock control</span>
        <h1 className="font-serif text-4xl font-light text-ivory">Inventory</h1>
      </div>

      <div className="overflow-x-auto border border-border bg-card/40">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-5 py-4 font-normal">Product</th>
              <th className="px-5 py-4 font-normal">Threshold</th>
              <th className="px-5 py-4 font-normal">Stock</th>
              <th className="px-5 py-4 font-normal">Status</th>
            </tr>
          </thead>
          <tbody>
            {PRODUCTS.map((p) => {
              const s = stock[p.id];
              const low = s <= p.lowStockThreshold;
              return (
                <tr key={p.id} className="border-b border-border/50">
                  <td className="px-5 py-4">
                    <p className="text-ivory">{p.title}</p>
                    <p className="text-xs text-muted-foreground">{p.brand}</p>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{p.lowStockThreshold}</td>
                  <td className="px-5 py-4">
                    <div className="flex w-fit items-center border border-border">
                      <button onClick={() => adjust(p.id, -1)} className="grid size-8 place-items-center hover:text-gold" aria-label="Decrease"><Minus className="size-3" /></button>
                      <span className="w-10 text-center text-ivory">{s}</span>
                      <button onClick={() => adjust(p.id, 1)} className="grid size-8 place-items-center hover:text-gold" aria-label="Increase"><Plus className="size-3" /></button>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`eyebrow ${s === 0 ? "!text-destructive" : low ? "!text-destructive" : "!text-gold"}`}>
                      {s === 0 ? "Out of stock" : low ? "Reorder" : "Healthy"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <button onClick={() => toast("Inventory saved")} className="eyebrow bg-gold px-7 py-3.5 !text-background hover:bg-gold-light">
        Save inventory
      </button>
    </div>
  );
}
