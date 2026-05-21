import { products } from "@/lib/mock-data";

export default function AdminDashboard() {
  const stats = [
    { label: "Products", value: products.length },
    { label: "Orders (7d)", value: 0 },
    { label: "Visitors (7d)", value: 0 },
    { label: "AI sessions (7d)", value: 0 },
  ];
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-display tracking-tight">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="border p-5 rounded-sm">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</p>
            <p className="mt-2 text-3xl font-display tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="border p-6 rounded-sm">
        <h2 className="text-lg font-display">Top viewed products</h2>
        <p className="text-sm text-muted-foreground mt-2">
          Event tracking + analytics wire up in Phase 6.
        </p>
      </div>
    </div>
  );
}
