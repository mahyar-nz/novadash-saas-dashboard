import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Layers3,
  LockKeyhole,
  Sparkles,
  Users
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const features = [
  {
    icon: BarChart3,
    title: "Executive analytics",
    text: "Track revenue, acquisition, retention, and customer health from one clean interface."
  },
  {
    icon: LockKeyhole,
    title: "Secure auth",
    text: "JWT sessions, hashed passwords, protected routes, and MongoDB-ready account storage."
  },
  {
    icon: Layers3,
    title: "Scalable UI system",
    text: "Reusable components, responsive layout, dark mode, and production-minded spacing."
  }
];

const testimonials = [
  {
    quote: "The UI feels like something our sales team could actually use every day.",
    name: "Elena Voss",
    role: "Founder, Northstar IO"
  },
  {
    quote: "Polished, fast, and easy to customize. Exactly the level of finish we wanted.",
    name: "Marcus Reid",
    role: "Operations Lead"
  }
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary font-black text-white">
              N
            </span>
            <span className="text-lg font-extrabold tracking-tight">NovaDash</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#pricing" className="hover:text-foreground">Pricing</a>
            <a href="#testimonials" className="hover:text-foreground">Customers</a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/login" className="hidden rounded-md px-3 py-2 text-sm font-semibold text-muted transition hover:bg-primary/10 hover:text-foreground sm:inline-flex">
              Login
            </Link>
            <Link href="/register" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-primary-dark">
              Get started
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(37,99,235,0.14),transparent_36%,rgba(16,185,129,0.12))]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted">
              <Sparkles className="h-4 w-4 text-primary" />
              Portfolio-grade SaaS dashboard
            </div>
            <h1 className="max-w-4xl text-4xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              NovaDash
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              A modern full-stack dashboard for teams that want crisp analytics,
              customer visibility, secure authentication, and an interface that feels ready for clients.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 text-base font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-primary-dark">
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/login" className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-surface px-5 text-base font-semibold transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5">
                View demo
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-surface p-4 shadow-soft">
            <div className="rounded-md border border-border bg-background p-4">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">Revenue this month</p>
                  <p className="text-3xl font-black">$128.4k</p>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-600 dark:text-emerald-300">
                  +12.8%
                </span>
              </div>
              <div className="grid grid-cols-7 items-end gap-2">
                {[48, 62, 54, 76, 68, 88, 96].map((height, index) => (
                  <div key={height} className="rounded-t-md bg-primary/20" style={{ height: `${height * 2}px` }}>
                    <div className="h-full rounded-t-md bg-primary" style={{ opacity: 0.55 + index * 0.06 }} />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {["24.8k users", "7.6% CVR", "1.2k leads"].map((item) => (
                <div key={item} className="rounded-md border border-border bg-background p-4">
                  <p className="text-sm font-semibold">{item}</p>
                  <p className="mt-1 text-xs text-muted">Updated live</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight">Everything a SaaS dashboard needs</h2>
          <p className="mt-3 text-muted">Clean pages, meaningful data states, and practical full-stack behavior.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-lg border border-border bg-surface p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                <Icon className="h-8 w-8 text-primary" />
                <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{feature.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="pricing" className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
          {["Starter", "Growth", "Scale"].map((plan, index) => (
            <div key={plan} className="rounded-lg border border-border bg-background p-6">
              <p className="text-sm font-semibold text-primary">{plan}</p>
              <p className="mt-4 text-4xl font-black">${[19, 79, 199][index]}</p>
              <p className="mt-2 text-sm text-muted">per workspace, per month</p>
              <ul className="mt-6 space-y-3 text-sm">
                {["Analytics dashboard", "Customer insights", "Secure team access"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="rounded-lg border border-border bg-surface p-6">
              <Users className="h-7 w-7 text-primary" />
              <p className="mt-4 text-lg font-medium leading-8">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-5 text-sm text-muted">
                <span className="font-semibold text-foreground">{item.name}</span> - {item.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 NovaDash. Built as a full-stack SaaS dashboard portfolio sample.</p>
          <div className="flex gap-4">
            <Link href="/login" className="hover:text-foreground">Login</Link>
            <Link href="/register" className="hover:text-foreground">Register</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
