"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const GROUPS = [
  { key: "aesthetic", label: "Aesthetic", options: ["Quiet Luxury", "Minimalist", "Editorial", "Romantic", "Sculptural"] },
  { key: "palette", label: "Palette", options: ["Bone", "Camel", "Black", "Sienna", "Ivory", "Gold"] },
  { key: "occasion", label: "Dresses for", options: ["Work", "Evening", "Weekend", "Travel", "Events"] },
  { key: "fit", label: "Preferred fit", options: ["Tailored", "Relaxed", "Oversized", "Bias / draped"] },
];

const SIZES = ["XS", "S", "M", "L", "Shoe 36–38", "Shoe 39–41"];

export default function StyleProfilePage() {
  const [selected, setSelected] = useState<Record<string, string[]>>({
    aesthetic: ["Quiet Luxury", "Minimalist"],
    palette: ["Bone", "Camel", "Black"],
    occasion: ["Work", "Evening"],
    fit: ["Tailored"],
  });
  const [sizes, setSizes] = useState<string[]>(["S", "Shoe 39–41"]);

  function toggle(group: string, opt: string) {
    setSelected((s) => {
      const cur = s[group] ?? [];
      return { ...s, [group]: cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt] };
    });
  }

  return (
    <div className="space-y-12">
      <div>
        <h2 className="font-serif text-3xl font-light text-ivory">Style profile</h2>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
          The more we know, the sharper your stylist. These preferences personalise your
          recommendations, AI looks, and the home edit.
        </p>
      </div>

      {GROUPS.map((g) => (
        <div key={g.key}>
          <p className="eyebrow !text-muted-foreground">{g.label}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {g.options.map((opt) => {
              const on = selected[g.key]?.includes(opt);
              return (
                <button
                  key={opt}
                  onClick={() => toggle(g.key, opt)}
                  className={cn(
                    "border px-4 py-2.5 text-sm transition-colors",
                    on ? "border-gold bg-gold text-background" : "border-border text-ivory/80 hover:border-gold hover:text-gold",
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div>
        <p className="eyebrow !text-muted-foreground">Your sizes</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {SIZES.map((s) => {
            const on = sizes.includes(s);
            return (
              <button
                key={s}
                onClick={() => setSizes((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]))}
                className={cn(
                  "border px-4 py-2.5 text-sm transition-colors",
                  on ? "border-gold bg-gold text-background" : "border-border text-ivory/80 hover:border-gold hover:text-gold",
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-4 border-t border-border pt-8">
        <button
          onClick={() => toast("Style profile saved — the AI will adapt")}
          className="eyebrow bg-gold px-7 py-4 !text-background hover:bg-gold-light"
        >
          Save preferences
        </button>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Sparkles className="size-3 text-gold" /> Feeds your AI recommendations
        </span>
      </div>
    </div>
  );
}
