"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { AuthField, GoogleButton, OrDivider } from "@/components/auth-bits";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);

    const result = await signIn("credentials", {
      email: fd.get("email"),
      password: fd.get("password"),
      redirect: false,
    });

    if (result?.error) {
      toast.error("Invalid email or password");
      setLoading(false);
      return;
    }

    toast.success("Welcome back");
    router.push("/account");
    setLoading(false);
  }

  return (
    <>
      <span className="eyebrow">Welcome back</span>
      <h1 className="display mt-2 text-4xl text-ivory">Sign in</h1>
      <p className="mt-2 text-sm text-muted-foreground">Continue to your edit and saved looks.</p>

      <GoogleButton label="Sign in with Google" />
      <OrDivider />

      <form onSubmit={submit} className="space-y-5">
        <AuthField name="email" label="Email" type="email" placeholder="you@example.com" required />
        <div>
          <div className="flex items-center justify-between">
            <label className="eyebrow !text-muted-foreground">Password</label>
            <Link href="#" className="text-xs text-muted-foreground hover:text-gold">Forgot?</Link>
          </div>
          <input
            name="password"
            type="password"
            required
            placeholder="••••••••"
            className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm outline-none focus:border-gold"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="eyebrow w-full bg-gold py-4 !text-background transition-opacity hover:bg-gold-light disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        New to ATELIER?{" "}
        <Link href="/register" className="link-underline text-gold">Create an account</Link>
      </p>
    </>
  );
}
