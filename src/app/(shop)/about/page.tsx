import Link from "next/link";
import { Sparkles } from "lucide-react";

export const metadata = { title: "The House" };

export default function AboutPage() {
  return (
    <div>
      {/* hero */}
      <section className="relative flex min-h-[60vh] items-center overflow-hidden" style={{ backgroundImage: "linear-gradient(155deg, #2a2118, #0e0c0a 70%)" }}>
        <div className="vignette absolute inset-0" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <span className="eyebrow">Est. 2024</span>
          <h1 className="display mt-5 text-5xl text-ivory lg:text-7xl">The House of ATELIER</h1>
          <p className="mt-6 text-lg leading-relaxed text-ivory/75">
            Fewer, finer things — chosen with intelligence, worn with intention.
          </p>
        </div>
      </section>

      {/* philosophy */}
      <section className="mx-auto max-w-3xl px-5 py-24">
        <div className="space-y-12">
          <Para n="01" title="Quiet over loud">
            We believe luxury whispers. No logos shouting, no trend-chasing — only considered pieces
            in tonal palettes, cut to last beyond a season. The wardrobe of someone who has nothing
            left to prove.
          </Para>
          <Para n="02" title="Intelligence in service of taste">
            Our AI stylist doesn't replace your eye — it sharpens it. Describe a moment and receive a
            complete look, with the reasoning behind every choice. Technology as a quiet assistant,
            never the headline.
          </Para>
          <Para n="03" title="Considered, not disposable">
            Every piece in the edit is selected to earn its place for years. We'd rather you bought
            one perfect thing than ten forgettable ones.
          </Para>
        </div>

        <div className="mt-16 flex items-center gap-4 border border-gold/30 bg-card/50 p-7">
          <Sparkles className="size-6 shrink-0 text-gold" />
          <div>
            <p className="text-ivory">Meet your stylist.</p>
            <Link href="/stylist" className="eyebrow link-underline text-gold">Compose a look →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Para({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-10">
      <span className="eyebrow !text-gold">{n}</span>
      <div>
        <h2 className="font-serif text-3xl font-light text-ivory">{title}</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}
