"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, ArrowUp, ImagePlus, Heart } from "lucide-react";
import { toast } from "sonner";
import { LOOKS, getProductById } from "@/lib/data";
import type { Look } from "@/lib/types";
import { ProductImage } from "./product-image";
import { Price } from "./price";
import { useStore } from "@/lib/store";

interface Msg {
  role: "user" | "ai";
  text: string;
  look?: Look;
}

const SUGGESTIONS = [
  "A gallery opening on Friday — quiet, not loud",
  "Workwear that doesn't try too hard",
  "Weekend in the city, considered but easy",
  "What goes with the Silk Column Dress?",
];

// fallback look picker (used when API unavailable)
function pickLookFallback(input: string): Look {
  const t = input.toLowerCase();
  if (t.includes("work") || t.includes("office")) return LOOKS[1];
  if (t.includes("weekend") || t.includes("easy") || t.includes("city")) return LOOKS[2];
  return LOOKS[0];
}

export function StylistChat() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      text: "I'm your ATELIER stylist. Tell me the occasion, your mood, or upload a piece you love — I'll compose a complete look.",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const addToCart = useStore((s) => s.addToCart);
  const toggleLook = useStore((s) => s.toggleWishLook);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  async function send(text: string) {
    if (!text.trim()) return;
    const history = messages.map((m) => ({ role: m.role === "ai" ? "assistant" : "user", content: m.text }));
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setThinking(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...history, { role: "user", content: text }] }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "ai", text: data.content ?? data.text ?? "Here is a look for you.", look: data.look },
      ]);
    } catch {
      const look = pickLookFallback(text);
      setMessages((m) => [
        ...m,
        { role: "ai", look, text: `${look.title} — ${look.rationale}` },
      ]);
    } finally {
      setThinking(false);
    }
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-9.5rem)] max-w-3xl flex-col px-5">
      {/* header */}
      <div className="flex items-center gap-3 border-b border-border py-6">
        <div className="grid size-10 place-items-center border border-gold/40">
          <Sparkles className="size-4 text-gold" />
        </div>
        <div>
          <h1 className="font-serif text-2xl font-light text-ivory">AI Stylist</h1>
          <p className="text-xs text-muted-foreground">Composing looks from the ATELIER edit</p>
        </div>
      </div>

      {/* messages */}
      <div className="flex-1 space-y-6 overflow-y-auto py-8">
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-auto max-w-[80%] bg-secondary px-5 py-3.5 text-sm text-ivory">
              {m.text}
            </div>
          ) : (
            <div key={i} className="max-w-[92%] space-y-4">
              <div className="border border-border bg-card px-5 py-4 text-sm leading-relaxed text-ivory/90">
                {m.text}
              </div>
              {m.look && <LookResult look={m.look} onAdd={addToCart} onSave={toggleLook} />}
            </div>
          ),
        )}

        {thinking && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="size-3.5 animate-pulse text-gold" /> Composing your look…
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* suggestions */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 pb-4">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="border border-border px-3 py-2 text-left text-xs text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mb-6 flex items-center gap-3 border border-border bg-card px-4 py-3"
      >
        <button type="button" onClick={() => toast("Photo upload — wired in Phase 5")} aria-label="Upload" className="text-muted-foreground hover:text-gold">
          <ImagePlus className="size-5" />
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe the occasion…"
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <button type="submit" aria-label="Send" className="grid size-9 place-items-center bg-gold text-background transition-colors hover:bg-gold-light">
          <ArrowUp className="size-4" />
        </button>
      </form>
    </div>
  );
}

function LookResult({
  look,
  onAdd,
  onSave,
}: {
  look: Look;
  onAdd: (id: string, size: string) => void;
  onSave: (id: string) => void;
}) {
  const products = look.productIds.map(getProductById).filter(Boolean);
  const total = products.reduce((s, p) => s + (p?.price ?? 0), 0);

  return (
    <div className="border border-gold/30 bg-card/60">
      <div className="grid grid-cols-3">
        {products.map((p) => (
          <Link key={p!.id} href={`/product/${p!.slug}`} className="relative aspect-[3/4] border-r border-border last:border-r-0">
            <ProductImage src={p!.image} alt={p!.title} tone={p!.tone} glyph={p!.brand[0]} sizes="200px" />
          </Link>
        ))}
      </div>
      <div className="flex items-center justify-between p-4">
        <Price usd={total} className="text-sm text-muted-foreground" />
        <div className="flex gap-2">
          <button
            onClick={() => {
              onSave(look.id);
              toast("Look saved to wishlist");
            }}
            className="grid size-9 place-items-center border border-border hover:border-gold"
            aria-label="Save look"
          >
            <Heart className="size-4 text-ivory" />
          </button>
          <button
            onClick={() => {
              products.forEach((p) => onAdd(p!.id, p!.sizes[0]));
              toast("Look added to bag");
            }}
            className="eyebrow bg-gold px-5 py-2.5 !text-background hover:bg-gold-light"
          >
            Add look
          </button>
        </div>
      </div>
    </div>
  );
}
