import Link from "next/link";

export default function AccountOverview() {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-display">Welcome back</h2>
        <p className="text-sm text-muted-foreground mt-2">
          Auth wires up in Phase 3 (NextAuth + Mongoose adapter).
        </p>
      </section>
      <section className="grid sm:grid-cols-2 gap-4">
        <Link href="/account/orders" className="border p-6 hover:bg-accent rounded-sm">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Orders</p>
          <p className="mt-2 text-2xl font-display">0</p>
        </Link>
        <Link href="/account/addresses" className="border p-6 hover:bg-accent rounded-sm">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Addresses</p>
          <p className="mt-2 text-2xl font-display">0</p>
        </Link>
      </section>
    </div>
  );
}
