import Link from "next/link";
import { Check, Sparkles } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-5 py-32 text-center">
      <div className="grid size-16 place-items-center rounded-full border border-gold/40">
        <Check className="size-7 text-gold" />
      </div>
      <span className="eyebrow">Order confirmed</span>
      <h1 className="display text-5xl text-ivory lg:text-6xl">Thank you</h1>
      <p className="max-w-md leading-relaxed text-muted-foreground">
        Your order is being prepared with care. A confirmation is on its way to your inbox —
        complete with styling notes from your AI stylist.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Link href="/account/orders" className="eyebrow bg-gold px-7 py-4 !text-background hover:bg-gold-light">
          View order
        </Link>
        <Link href="/stylist" className="eyebrow inline-flex items-center gap-2 border border-border px-7 py-4 hover:border-gold hover:text-gold">
          <Sparkles className="size-3.5" /> Style the next look
        </Link>
      </div>
    </div>
  );
}
