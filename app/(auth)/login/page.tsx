"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@novadash.com");
  const [password, setPassword] = useState("Demo1234");
  const [nextPath, setNextPath] = useState("/dashboard");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setNextPath(params.get("next") || "/dashboard");
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.message || "Unable to sign in.");
      return;
    }

    router.push(nextPath);
    router.refresh();
  }

  return (
    <Card className="mx-auto w-full max-w-md p-6 sm:p-8">
      <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
      <p className="mt-2 text-sm text-muted">Use the demo credentials or your MongoDB-backed account.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium">Email</label>
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Password</label>
          <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </div>
        {error ? <p className="rounded-md bg-rose-500/10 p-3 text-sm text-rose-600 dark:text-rose-300">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <LoadingSpinner label="Signing in" /> : <>Sign in <ArrowRight className="h-4 w-4" /></>}
        </Button>
      </form>

      <div className="mt-5 rounded-md border border-border bg-background p-3 text-sm text-muted">
        <p className="font-semibold text-foreground">Demo credentials</p>
        <p>email: demo@novadash.com</p>
        <p>password: Demo1234</p>
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        No account?{" "}
        <Link href="/register" className="font-semibold text-primary hover:underline">
          Create one
        </Link>
      </p>
    </Card>
  );
}
