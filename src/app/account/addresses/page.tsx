import { Button } from "@/components/ui/button";

export default function AddressesPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-display">Saved addresses</h2>
      <p className="text-sm text-muted-foreground">No addresses saved yet.</p>
      <Button>Add address</Button>
    </div>
  );
}
