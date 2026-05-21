"use client";
import * as React from "react";
import { Ruler, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import type { Product } from "@/types";

const QUICK_PROMPTS = [
  "Daily commute with laptop",
  "Weekend trip — 2 nights",
  "Evening event",
  "Gym + work essentials",
];

export function SizeGuideButton({ product }: { product: Product }) {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [answer, setAnswer] = React.useState<string | null>(null);

  const ask = async (text: string) => {
    setLoading(true);
    setAnswer(null);
    await new Promise((r) => setTimeout(r, 700));
    const cap = product.capacity;
    const fits = product.fits.join(", ");
    let verdict = "A balanced match for what you described.";
    if (/laptop/i.test(text) && cap < 8)
      verdict = "This silhouette won't fit a laptop. Consider the Atelier Weekender or Monolith Backpack.";
    else if (/evening|event|gala/i.test(text) && cap > 5)
      verdict = "Roomy for evening. The Opera Clutch or Ivoire Mini would feel more elegant.";
    else if (/weekend|travel/i.test(text) && cap < 12)
      verdict = "Too compact for 48 hours. Look at the Atelier Weekender.";
    setAnswer(
      `${verdict}\n\nThis bag holds ${cap}L and comfortably fits: ${fits}. Dimensions ${product.dimensions.width}×${product.dimensions.height}×${product.dimensions.depth} ${product.dimensions.unit}.`,
    );
    setLoading(false);
  };

  return (
    <>
      <Button variant="outline" size="lg" className="w-full" onClick={() => setOpen(true)}>
        <Ruler className="mr-2 h-4 w-4" /> Smart Size Guide
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="w-full max-w-md flex flex-col p-0">
          <SheetHeader className="border-b">
            <SheetTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> Smart Size Guide
            </SheetTitle>
            <SheetDescription>
              Tell us what you'll carry. We'll tell you if this bag fits.
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Quick picks</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setQ(p);
                      ask(p);
                    }}
                    className="text-xs px-3 h-8 border border-input rounded-sm hover:bg-accent"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {answer && (
              <div className="rounded-sm border bg-muted/30 p-4 text-sm whitespace-pre-wrap leading-relaxed">
                {answer}
              </div>
            )}
            {loading && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Analysing fit...
              </div>
            )}
          </div>

          <div className="border-t p-4 flex gap-2">
            <Input
              placeholder="Describe what you carry..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && q && ask(q)}
            />
            <Button onClick={() => q && ask(q)} disabled={!q || loading}>
              Ask
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
