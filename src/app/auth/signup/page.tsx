import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata = { title: "Create account — Maison Noir" };

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <p className="font-display text-2xl tracking-[0.2em] uppercase">Maison Noir</p>
          <h1 className="mt-4 text-3xl font-display tracking-tight">Create account</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Join Maison Noir for a curated luxury experience
          </p>
        </div>
        <SignUpForm />
      </div>
    </div>
  );
}
