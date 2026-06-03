"use client";

import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import type { Currency } from "@/lib/types";
import { cn } from "@/lib/utils";

const CURRENCIES: Currency[] = ["USD", "EUR", "GBP"];

export default function SettingsPage() {
  const currency = useStore((s) => s.currency);
  const setCurrency = useStore((s) => s.setCurrency);
  const hydrated = useHydrated();

  return (
    <div className="max-w-xl space-y-12">
      <h2 className="font-serif text-3xl font-light text-ivory">Settings</h2>

      {/* profile */}
      <Block title="Profile">
        <Field label="Full name" defaultValue="Olivia Bennett" />
        <Field label="Email" type="email" defaultValue="olivia@example.com" />
      </Block>

      {/* currency */}
      <Block title="Preferred currency">
        <div className="flex gap-2">
          {CURRENCIES.map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={cn(
                "eyebrow border px-5 py-3 transition-colors",
                (hydrated ? currency : "USD") === c ? "border-gold bg-gold !text-background" : "border-border hover:border-gold hover:!text-gold",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </Block>

      {/* address */}
      <Block title="Default address">
        <Field label="Address" defaultValue="14 Marylebone High Street" />
        <div className="grid grid-cols-2 gap-4">
          <Field label="City" defaultValue="London" />
          <Field label="Postal code" defaultValue="W1U 4PJ" />
        </div>
      </Block>

      {/* password */}
      <Block title="Password">
        <Field label="New password" type="password" placeholder="••••••••" />
        <Field label="Confirm password" type="password" placeholder="••••••••" />
      </Block>

      <button
        onClick={() => toast("Settings saved")}
        className="eyebrow bg-gold px-7 py-4 !text-background hover:bg-gold-light"
      >
        Save changes
      </button>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 border-b border-border pb-10">
      <p className="eyebrow !text-muted-foreground">{title}</p>
      {children}
    </section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs text-muted-foreground">{label}</label>
      <input
        {...props}
        className="mt-1.5 w-full border-b border-border bg-transparent py-2.5 text-sm outline-none transition-colors focus:border-gold"
      />
    </div>
  );
}
