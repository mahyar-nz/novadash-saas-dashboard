import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary font-black text-white">
            N
          </span>
          <span className="text-lg font-extrabold tracking-tight">NovaDash</span>
        </Link>
        <ThemeToggle />
      </header>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1fr] lg:px-8 lg:py-16">
        <div className="hidden flex-col justify-center lg:flex">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Secure access</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight">Run your SaaS from one polished workspace.</h1>
          <p className="mt-5 max-w-lg text-muted">
            Sign in to explore dashboards, analytics, customers, profile settings, and the full protected app flow.
          </p>
        </div>
        {children}
      </section>
    </main>
  );
}
