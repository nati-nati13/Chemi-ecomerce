import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata = { title: "Sign in — Maison Noir" };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const sp = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <p className="font-display text-2xl tracking-[0.2em] uppercase">Maison Noir</p>
          <h1 className="mt-4 text-3xl font-display tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to your account</p>
        </div>
        <SignInForm callbackUrl={sp.callbackUrl ?? "/account"} />
      </div>
    </div>
  );
}
