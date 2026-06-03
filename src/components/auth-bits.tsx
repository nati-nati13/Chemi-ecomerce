"use client";

import { signIn } from "next-auth/react";
import { toast } from "sonner";

export function GoogleButton({ label }: { label: string }) {
  return (
    <button
      onClick={() => signIn("google", { callbackUrl: "/account" })}
      className="mt-8 flex w-full items-center justify-center gap-3 border border-border py-3.5 text-sm text-ivory transition-colors hover:border-gold"
    >
      <svg className="size-4" viewBox="0 0 24 24" aria-hidden>
        <path fill="#E8DFD0" d="M21.35 11.1H12v2.92h5.35c-.23 1.5-1.7 4.4-5.35 4.4-3.22 0-5.85-2.66-5.85-5.94S8.78 6.54 12 6.54c1.83 0 3.06.78 3.76 1.45l2.56-2.47C16.73 3.96 14.6 3 12 3 6.98 3 2.9 7.03 2.9 12s4.08 9 9.1 9c5.25 0 8.73-3.69 8.73-8.89 0-.6-.06-1.06-.16-1.51z" />
      </svg>
      {label}
    </button>
  );
}

export function OrDivider() {
  return (
    <div className="my-7 flex items-center gap-4">
      <span className="h-px flex-1 bg-border" />
      <span className="eyebrow !text-[0.6rem] !text-muted-foreground">or</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export function AuthField({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="eyebrow !text-muted-foreground">{label}</label>
      <input
        {...props}
        className="mt-2 w-full border-b border-border bg-transparent py-2.5 text-sm outline-none transition-colors focus:border-gold"
      />
    </div>
  );
}
