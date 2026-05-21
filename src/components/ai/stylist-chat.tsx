"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/mock-data";
import { cn, formatPrice } from "@/lib/utils";
import type { ChatMessage } from "@/types";

const INTRO: ChatMessage = {
  role: "assistant",
  content:
    "Hello — I'm here to find your next bag. To start: what is the occasion or moment you're shopping for?",
};

export function StylistChat() {
  const [msgs, setMsgs] = React.useState<ChatMessage[]>([INTRO]);
  const [q, setQ] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading]);

  const send = async (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", content: text }]);
    setQ("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));

    const t = text.toLowerCase();
    let picks = [...products];
    if (/evening|gala|event|night/.test(t))
      picks = picks.filter((p) => p.occasion.some((o) => ["evening", "special", "gala"].includes(o)));
    else if (/laptop|work|commute|office/.test(t))
      picks = picks.filter((p) => p.fits.some((f) => /laptop/i.test(f)));
    else if (/travel|weekend/.test(t))
      picks = picks.filter((p) => p.occasion.some((o) => ["travel", "weekend"].includes(o)));
    else if (/compact|small|mini/.test(t))
      picks = picks.filter((p) => p.capacity <= 5);
    picks = picks.slice(0, 4);

    setMsgs((m) => [
      ...m,
      {
        role: "assistant",
        content:
          picks.length > 0
            ? "Here are pieces curated for that. Which direction feels closest to you?"
            : "Tell me more about the colour, structure or feel you're imagining.",
        products: picks.map((p) => p.id),
      },
    ]);
    setLoading(false);
  };

  return (
    <div className="border rounded-sm bg-background flex flex-col h-[640px]">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {msgs.map((m, i) => (
          <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[80%] rounded-sm px-4 py-3 text-sm leading-relaxed",
                m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted",
              )}
            >
              {m.content}
              {m.products && m.products.length > 0 && (
                <div className="mt-4 grid sm:grid-cols-2 gap-2">
                  {m.products.map((id) => {
                    const p = products.find((x) => x.id === id)!;
                    return (
                      <Link
                        href={`/shop/${p.slug}`}
                        key={p.id}
                        className="flex gap-3 rounded-sm bg-background border p-2 hover:bg-accent"
                      >
                        <div className="relative h-20 w-16 shrink-0 bg-muted">
                          <Image src={p.images[0]} alt={p.title} fill className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-display line-clamp-1">{p.title}</p>
                          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">
                            {p.category}
                          </p>
                          <p className="text-xs mt-1 tabular-nums">{formatPrice(p.price)}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Curating...
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="border-t p-3 flex gap-2">
        <Input
          placeholder="Describe what you're looking for..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(q)}
        />
        <Button onClick={() => send(q)} disabled={!q || loading} size="icon">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
