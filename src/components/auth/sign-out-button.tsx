"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="block text-sm text-muted-foreground hover:underline"
    >
      Sign out
    </button>
  );
}
