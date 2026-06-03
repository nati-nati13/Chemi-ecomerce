import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* editorial panel */}
      <div
        className="relative hidden flex-col justify-between p-12 lg:flex"
        style={{ backgroundImage: "linear-gradient(155deg, #2a2118, #0e0c0a 70%)" }}
      >
        <div className="vignette absolute inset-0" />
        <Link href="/" className="relative font-serif text-2xl font-light tracking-[0.3em] text-ivory">
          ATELIER
        </Link>
        <div className="relative max-w-md">
          <p className="display text-4xl font-light leading-tight text-ivory">
            A wardrobe of intention — composed with intelligence, finished by you.
          </p>
          <p className="eyebrow mt-6 !text-muted-foreground">Quiet Luxury · Styled by AI</p>
        </div>
        <span className="relative text-xs text-muted-foreground">© {new Date().getFullYear()} ATELIER</span>
      </div>

      {/* form panel */}
      <div className="flex flex-col items-center justify-center px-5 py-16">
        <Link href="/" className="mb-12 font-serif text-xl tracking-[0.3em] text-ivory lg:hidden">
          ATELIER
        </Link>
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
