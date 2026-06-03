import { TrendingUp, ShoppingBag, DollarSign, AlertTriangle, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/lib/data";

const REVENUE = [42, 55, 38, 61, 72, 58, 80, 67, 90, 76, 95, 88];
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

const RECENT = [
  { id: "ATL-20418", customer: "Olivia Bennett", total: 1770, status: "Paid" },
  { id: "ATL-20417", customer: "Mara Lindqvist", total: 980, status: "Fulfilled" },
  { id: "ATL-20416", customer: "Inès Caron", total: 2400, status: "Paid" },
  { id: "ATL-20415", customer: "Sofia Greco", total: 540, status: "Shipped" },
];

export default function AdminDashboard() {
  const lowStock = PRODUCTS.filter((p) => p.stock <= p.lowStockThreshold);

  return (
    <div className="space-y-10">
      <div>
        <span className="eyebrow">Overview</span>
        <h1 className="font-serif text-4xl font-light text-ivory">Dashboard</h1>
      </div>

      {/* KPIs */}
      <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: DollarSign, label: "Revenue (30d)", value: "$84,210", delta: "+12.4%" },
          { icon: ShoppingBag, label: "Orders", value: "318", delta: "+6.1%" },
          { icon: TrendingUp, label: "Avg. order value", value: "$1,264", delta: "+3.8%" },
          { icon: AlertTriangle, label: "Low stock", value: String(lowStock.length), delta: "Action", warn: true },
        ].map(({ icon: Icon, label, value, delta, warn }) => (
          <div key={label} className="bg-card px-6 py-6">
            <div className="flex items-center justify-between">
              <Icon className={warn ? "size-4 text-destructive" : "size-4 text-gold"} />
              <span className={`text-xs ${warn ? "text-destructive" : "text-gold"}`}>{delta}</span>
            </div>
            <p className="display mt-4 text-3xl text-ivory">{value}</p>
            <p className="eyebrow mt-1 !text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        {/* revenue chart */}
        <div className="border border-border bg-card/40 p-7">
          <p className="eyebrow !text-muted-foreground">Revenue · this year</p>
          <div className="mt-8 flex h-48 items-end gap-2">
            {REVENUE.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full bg-gradient-to-t from-gold/30 to-gold transition-all hover:from-gold hover:to-gold-light" style={{ height: `${v}%` }} />
                <span className="text-[0.6rem] text-muted-foreground">{MONTHS[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* low stock alerts */}
        <div className="border border-border bg-card/40 p-7">
          <p className="eyebrow inline-flex items-center gap-2 !text-destructive">
            <AlertTriangle className="size-3.5" /> Low stock
          </p>
          <div className="mt-5 space-y-4">
            {lowStock.length === 0 && <p className="text-sm text-muted-foreground">All stocked.</p>}
            {lowStock.map((p) => (
              <div key={p.id} className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <p className="text-sm text-ivory">{p.title}</p>
                  <p className="text-xs text-muted-foreground">{p.brand}</p>
                </div>
                <span className="eyebrow !text-destructive">{p.stock} left</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* recent orders */}
      <div className="border border-border bg-card/40 p-7">
        <p className="eyebrow !text-muted-foreground">Recent orders</p>
        <table className="mt-5 w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="pb-3 font-normal">Order</th>
              <th className="pb-3 font-normal">Customer</th>
              <th className="pb-3 font-normal">Status</th>
              <th className="pb-3 text-right font-normal">Total</th>
            </tr>
          </thead>
          <tbody>
            {RECENT.map((o) => (
              <tr key={o.id} className="border-b border-border/50">
                <td className="py-3 text-ivory">#{o.id}</td>
                <td className="py-3 text-muted-foreground">{o.customer}</td>
                <td className="py-3"><span className="eyebrow !text-gold">{o.status}</span></td>
                <td className="py-3 text-right text-ivory">${o.total.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI assist banner */}
      <div className="flex items-center gap-4 border border-gold/30 bg-card/50 p-6">
        <Sparkles className="size-5 shrink-0 text-gold" />
        <p className="text-sm text-ivory/85">
          <span className="text-gold">AI assist —</span> generate product descriptions, summarise reviews,
          and surface restock suggestions from the Products screen.
        </p>
      </div>
    </div>
  );
}
