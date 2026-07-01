"use client";

import { Save } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function ProfilePage() {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner label="Loading profile" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Account</p>
        <h1 className="text-3xl font-black tracking-tight">Profile</h1>
        <p className="mt-2 text-muted">User information and editable account details for the signed-in workspace owner.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-lg bg-primary/10 text-4xl font-black text-primary">
            {user?.name?.charAt(0) || "N"}
          </div>
          <h2 className="mt-5 text-xl font-bold">{user?.name || "NovaDash User"}</h2>
          <p className="text-sm text-muted">{user?.email}</p>
          <div className="mt-5 rounded-md border border-border bg-background p-4 text-left text-sm">
            <p className="font-semibold">Account details</p>
            <p className="mt-2 text-muted">Role: {user?.role || "Dashboard Owner"}</p>
            <p className="text-muted">Company: {user?.company || "NovaDash Labs"}</p>
            <p className="text-muted">Joined: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Demo account"}</p>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">Editable Profile</h2>
          <p className="mb-5 text-sm text-muted">This form is presentation-ready and can be connected to a profile API.</p>
          <form className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Full name</label>
              <Input defaultValue={user?.name || ""} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Email</label>
              <Input defaultValue={user?.email || ""} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Company</label>
              <Input defaultValue={user?.company || "NovaDash Labs"} />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Role</label>
              <Input defaultValue={user?.role || "Dashboard Owner"} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium">Bio</label>
              <textarea
                className="min-h-28 w-full rounded-md border border-border bg-surface p-3 text-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-4 focus:ring-primary/10"
                defaultValue="Building smarter analytics workflows for growing SaaS teams."
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="button">
                <Save className="h-4 w-4" />
                Save changes
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
