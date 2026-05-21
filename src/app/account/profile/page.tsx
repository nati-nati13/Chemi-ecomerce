import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-md">
      <h2 className="text-xl font-display">Profile</h2>
      <div className="space-y-3">
        <Input placeholder="Full name" />
        <Input type="email" placeholder="Email" />
        <Input placeholder="Phone" />
      </div>
      <Button>Save changes</Button>
    </div>
  );
}
