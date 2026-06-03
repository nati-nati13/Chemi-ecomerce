const CUSTOMERS = [
  { name: "Olivia Bennett", email: "olivia@example.com", orders: 4, spent: 6430, role: "Customer" },
  { name: "Mara Lindqvist", email: "mara@example.com", orders: 2, spent: 1960, role: "Customer" },
  { name: "Inès Caron", email: "ines@example.com", orders: 7, spent: 12840, role: "VIP" },
  { name: "Sofia Greco", email: "sofia@example.com", orders: 1, spent: 540, role: "Customer" },
  { name: "Hana Yi", email: "hana@example.com", orders: 5, spent: 8210, role: "VIP" },
];

export default function AdminCustomers() {
  return (
    <div className="space-y-8">
      <div>
        <span className="eyebrow">Clientele</span>
        <h1 className="font-serif text-4xl font-light text-ivory">Customers</h1>
      </div>

      <div className="overflow-x-auto border border-border bg-card/40">
        <table className="w-full min-w-[600px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-5 py-4 font-normal">Name</th>
              <th className="px-5 py-4 font-normal">Email</th>
              <th className="px-5 py-4 font-normal">Orders</th>
              <th className="px-5 py-4 font-normal">Lifetime</th>
              <th className="px-5 py-4 font-normal">Tier</th>
            </tr>
          </thead>
          <tbody>
            {CUSTOMERS.map((c) => (
              <tr key={c.email} className="border-b border-border/50 hover:bg-secondary/40">
                <td className="px-5 py-4 text-ivory">{c.name}</td>
                <td className="px-5 py-4 text-muted-foreground">{c.email}</td>
                <td className="px-5 py-4 text-muted-foreground">{c.orders}</td>
                <td className="px-5 py-4 text-ivory">${c.spent.toLocaleString()}</td>
                <td className="px-5 py-4">
                  <span className={`eyebrow ${c.role === "VIP" ? "!text-gold" : "!text-muted-foreground"}`}>{c.role}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
