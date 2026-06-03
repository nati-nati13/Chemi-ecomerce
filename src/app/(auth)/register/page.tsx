"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { AuthField, GoogleButton, OrDivider } from "@/components/auth-bits";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const name = `${fd.get("firstName")} ${fd.get("lastName")}`.trim();
    const email = fd.get("email") as string;
    const password = fd.get("password") as string;

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (!res.ok) {
      const data = await res.json();
      toast.error(data.error ?? "Registration failed");
      setLoading(false);
      return;
    }

    // auto sign-in after register
    const result = await signIn("credentials", { email, password, redirect: false });
    if (result?.error) {
      toast.error("Registered — please sign in");
      router.push("/login");
    } else {
      toast.success("Welcome to ATELIER");
      router.push("/account/style");
    }
    setLoading(false);
  }

  return (
    <>
      <span className="eyebrow">Join the house</span>
      <h1 className="display mt-2 text-4xl text-ivory">Create account</h1>
      <p className="mt-2 text-sm text-muted-foreground">Unlock personalised AI styling and saved looks.</p>

      <GoogleButton label="Continue with Google" />
      <OrDivider />

      <form onSubmit={submit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <AuthField name="firstName" label="First name" placeholder="Olivia" required />
          <AuthField name="lastName" label="Last name" placeholder="Bennett" required />
        </div>
        <AuthField name="email" label="Email" type="email" placeholder="you@example.com" required />
        <AuthField name="password" label="Password" type="password" placeholder="Min 8 characters" required minLength={8} />

        <label className="flex items-start gap-3 text-xs text-muted-foreground">
          <input type="checkbox" required className="mt-0.5 accent-[#9e8a72]" />
          <span>
            I agree to the{" "}
            <Link href="/privacy" className="link-underline text-gold">privacy policy</Link> and terms.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="eyebrow w-full bg-gold py-4 !text-background transition-opacity hover:bg-gold-light disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="link-underline text-gold">Sign in</Link>
      </p>
    </>
  );
}
