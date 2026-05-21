export default function AdminOrders() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-display tracking-tight">Orders</h1>
      <p className="text-sm text-muted-foreground">
        No orders yet. Stripe webhook → order creation wires up in Phase 4.
      </p>
    </div>
  );
}
