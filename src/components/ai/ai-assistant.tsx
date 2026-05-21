"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/mock-data";
import { cn, formatPrice } from "@/lib/utils";
import type { ChatMessage } from "@/types";

const INTRO: ChatMessage = {
  role: "assistant",
  content:
    "Hello — I'm your Maison Noir stylist. Tell me about your style, the moment you're shopping for, or what you need to carry. I'll suggest pieces that fit.",
};

const SUGGESTIONS = [
  "Bag for an evening event",
  "Daily laptop carry",
  "Weekend travel",
  "Something compact and elegant",
];

export function AIAssistant() {
  const [open, setOpen] = React.useState(false);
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
    await new Promise((r) => setTimeout(r, 800));

    // Naive matcher — replaced by real AI in Phase 5
    const t = text.toLowerCase();
    let picks = [...products];
    if (/evening|event|gala|night/.test(t))
      picks = picks.filter((p) => p.occasion.some((o) => ["evening", "special", "gala"].includes(o)));
    else if (/laptop|work|commute|office/.test(t))
      picks = picks.filter((p) => p.fits.some((f) => /laptop/i.test(f)) || p.occasion.includes("work"));
    else if (/travel|weekend|trip/.test(t))
      picks = picks.filter((p) => p.occasion.some((o) => ["travel", "weekend"].includes(o)));
    else if (/compact|small|mini|elegant/.test(t))
      picks = picks.filter((p) => p.capacity <= 5);
    picks = picks.slice(0, 3);

    const reply: ChatMessage = {
      role: "assistant",
      content:
        picks.length > 0
          ? `Based on what you've described, I'd consider these:`
          : `I don't have a perfect match yet. Could you tell me more — colour, occasion, what you'd carry?`,
      products: picks.map((p) => p.id),
    };
    setMsgs((m) => [...m, reply]);
    setLoading(false);
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105"
        aria-label="Open AI Stylist"
      >
        <Sparkles className="h-5 w-5" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[min(420px,calc(100vw-2rem))] h-[min(640px,calc(100vh-3rem))] rounded-sm border border-border bg-background shadow-2xl flex flex-col overflow-hidden">
      <header className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          <p className="text-sm font-display tracking-tight">AI Stylist</p>
        </div>
        <button onClick={() => setOpen(false)} aria-label="Close" className="hover:opacity-70">
          <X className="h-4 w-4" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {msgs.map((m, i) => (
          <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[85%] rounded-sm px-3 py-2 text-sm leading-relaxed",
                m.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground",
              )}
            >
              {m.content}
              {m.products && m.products.length > 0 && (
                <div className="mt-3 grid gap-2">
                  {m.products.map((id) => {
                    const p = products.find((x) => x.id === id)!;
                    return (
                      <Link
                        href={`/shop/${p.slug}`}
                        key={p.id}
                        onClick={() => setOpen(false)}
                        className="flex gap-3 rounded-sm bg-background border p-2 hover:bg-accent"
                      >
                        <div className="relative h-16 w-14 shrink-0 bg-muted">
                          <Image src={p.images[0]} alt={p.title} fill className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium font-display line-clamp-1">{p.title}</p>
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
        {msgs.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-xs px-3 h-8 border border-input rounded-sm hover:bg-accent"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t p-3 flex gap-2">
        <Input
          placeholder="Describe what you're after..."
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
