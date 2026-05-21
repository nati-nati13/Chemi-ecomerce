import { Sparkles } from "lucide-react";
import { StylistChat } from "@/components/ai/stylist-chat";

export default function StylistPage() {
  return (
    <div className="container py-12 max-w-3xl">
      <div className="text-center">
        <Sparkles className="mx-auto h-7 w-7 stroke-[1.2]" />
        <h1 className="mt-4 text-4xl md:text-5xl font-display tracking-tight">AI Stylist</h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          A curated conversation. Describe your lifestyle, your moment, what you carry — we'll
          recommend pieces that fit.
        </p>
      </div>
      <div className="mt-12">
        <StylistChat />
      </div>
    </div>
  );
}
