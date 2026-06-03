"use client";

import { useState } from "react";
import { Plus, Sparkles, Pencil } from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS } from "@/lib/data";
import { ProductImage } from "@/components/product-image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function AdminProducts() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <span className="eyebrow">Catalogue</span>
          <h1 className="font-serif text-4xl font-light text-ivory">Products</h1>
        </div>
        <NewProductDialog />
      </div>

      <div className="overflow-x-auto border border-border bg-card/40">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-5 py-4 font-normal">Product</th>
              <th className="px-5 py-4 font-normal">Category</th>
              <th className="px-5 py-4 font-normal">Price</th>
              <th className="px-5 py-4 font-normal">Stock</th>
              <th className="px-5 py-4 font-normal">Status</th>
              <th className="px-5 py-4" />
            </tr>
          </thead>
          <tbody>
            {PRODUCTS.map((p) => {
              const low = p.stock <= p.lowStockThreshold;
              return (
                <tr key={p.id} className="border-b border-border/50 hover:bg-secondary/40">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative aspect-[3/4] w-10 shrink-0">
                        <ProductImage src={p.image} alt={p.title} tone={p.tone} glyph={p.brand[0]} sizes="40px" />
                      </div>
                      <div>
                        <p className="text-ivory">{p.title}</p>
                        <p className="text-xs text-muted-foreground">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 capitalize text-muted-foreground">{p.category}</td>
                  <td className="px-5 py-4 text-ivory">${p.price.toLocaleString()}</td>
                  <td className="px-5 py-4">
                    <span className={low ? "text-destructive" : "text-ivory"}>{p.stock}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`eyebrow ${low ? "!text-destructive" : "!text-gold"}`}>
                      {p.stock === 0 ? "Sold out" : low ? "Low" : "Live"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button onClick={() => toast(`Editing ${p.title}`)} className="text-muted-foreground hover:text-gold">
                      <Pencil className="size-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function NewProductDialog() {
  const [title, setTitle] = useState("");
  const [keywords, setKeywords] = useState("");
  const [desc, setDesc] = useState("");
  const [generating, setGenerating] = useState(false);

  async function generate() {
    if (!title && !keywords) { toast("Add a title or keywords first"); return; }
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/describe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, keywords }),
      });
      const data = await res.json();
      setDesc(data.description ?? "");
      toast("Description generated");
    } catch {
      toast.error("Generation failed");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger className="eyebrow inline-flex items-center gap-2 bg-gold px-5 py-3 !text-background hover:bg-gold-light">
        <Plus className="size-4" /> New product
      </DialogTrigger>
      <DialogContent className="max-w-lg rounded-none border-border bg-card">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-light text-ivory">New product</DialogTitle>
        </DialogHeader>
        <div className="space-y-5">
          <AdminField label="Title" value={title} onChange={setTitle} placeholder="Silk Column Dress" />
          <AdminField label="Keywords (for AI)" value={keywords} onChange={setKeywords} placeholder="sand-washed silk, bias-cut, evening" />

          <div>
            <div className="flex items-center justify-between">
              <label className="eyebrow !text-muted-foreground">Description</label>
              <button
                onClick={generate}
                disabled={generating}
                className="eyebrow inline-flex items-center gap-1.5 text-gold hover:text-gold-light disabled:opacity-60"
              >
                <Sparkles className="size-3" /> {generating ? "Generating…" : "Generate with AI"}
              </button>
            </div>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={5}
              placeholder="Write, or generate with AI…"
              className="mt-2 w-full border border-border bg-transparent p-3 text-sm leading-relaxed outline-none focus:border-gold"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AdminField label="Price (USD)" placeholder="1290" />
            <AdminField label="Stock" placeholder="6" />
          </div>

          <button
            onClick={() => toast("Product saved (mock) — wired to Mongoose in Phase 2")}
            className="eyebrow w-full bg-gold py-3.5 !text-background hover:bg-gold-light"
          >
            Save product
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AdminField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="eyebrow !text-muted-foreground">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm outline-none focus:border-gold"
      />
    </div>
  );
}
