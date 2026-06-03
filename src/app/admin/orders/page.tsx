const ORDERS = [
  { id: "ATL-20418", customer: "Olivia Bennett", date: "12 May", items: 2, total: 1770, status: "Paid" },
  { id: "ATL-20417", customer: "Mara Lindqvist", date: "12 May", items: 1, total: 980, status: "Fulfilled" },
  { id: "ATL-20416", customer: "Inès Caron", date: "11 May", items: 1, total: 2400, status: "Paid" },
  { id: "ATL-20415", customer: "Sofia Greco", date: "11 May", items: 1, total: 540, status: "Shipped" },
  { id: "ATL-20414", customer: "Hana Yi", date: "10 May", items: 3, total: 2120, status: "Delivered" },
  { id: "ATL-20413", customer: "Léa Moreau", date: "10 May", items: 1, total: 320, status: "Refunded" },
];

const STATUS_COLOR: Record<string, string> = {
  Paid: "!text-gold",
  Fulfilled: "!text-gold-light",
  Shipped: "!text-gold-light",
  Delivered: "!text-muted-foreground",
  Refunded: "!text-destructive",
};

export default function AdminOrders() {
  return (
    <div className="space-y-8">
      <div>
        <span className="eyebrow">Fulfilment</span>
        <h1 className="font-serif text-4xl font-light text-ivory">Orders</h1>
      </div>

      <div className="overflow-x-auto border border-border bg-card/40">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-5 py-4 font-normal">Order</th>
              <th className="px-5 py-4 font-normal">Customer</th>
              <th className="px-5 py-4 font-normal">Date</th>
              <th className="px-5 py-4 font-normal">Items</th>
              <th className="px-5 py-4 font-normal">Status</th>
              <th className="px-5 py-4 text-right font-normal">Total</th>
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((o) => (
              <tr key={o.id} className="border-b border-border/50 hover:bg-secondary/40">
                <td className="px-5 py-4 text-ivory">#{o.id}</td>
                <td className="px-5 py-4 text-muted-foreground">{o.customer}</td>
                <td className="px-5 py-4 text-muted-foreground">{o.date}</td>
                <td className="px-5 py-4 text-muted-foreground">{o.items}</td>
                <td className="px-5 py-4"><span className={`eyebrow ${STATUS_COLOR[o.status]}`}>{o.status}</span></td>
                <td className="px-5 py-4 text-right text-ivory">${o.total.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
