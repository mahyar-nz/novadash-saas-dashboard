"use client";

import { KeyRound, Mail, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const toggles = [
  { label: "Product updates", description: "Email me about new dashboard features.", enabled: true },
  { label: "Weekly report", description: "Send performance summaries every Monday.", enabled: true },
  { label: "Security alerts", description: "Notify me when a new device signs in.", enabled: true },
  { label: "Marketing emails", description: "Occasional product tips and launch notes.", enabled: false }
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Workspace</p>
        <h1 className="text-3xl font-black tracking-tight">Settings</h1>
        <p className="mt-2 text-muted">General preferences, notifications, security, and appearance.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <div className="mb-5 flex items-center gap-3">
            <SlidersHorizontal className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">General Settings</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Workspace name</label>
              <Input defaultValue="NovaDash Labs" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Default currency</label>
              <Input defaultValue="USD" />
            </div>
            <Button type="button">Save settings</Button>
          </div>
        </Card>

        <Card>
          <div className="mb-5 flex items-center gap-3">
            <Mail className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Notification Settings</h2>
          </div>
          <div className="space-y-4">
            {toggles.map((item) => (
              <label key={item.label} className="flex cursor-pointer items-center justify-between gap-4 rounded-md border border-border bg-background p-4">
                <span>
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="block text-sm text-muted">{item.description}</span>
                </span>
                <input type="checkbox" defaultChecked={item.enabled} className="h-5 w-5 accent-primary" />
              </label>
            ))}
          </div>
        </Card>

        <Card>
          <div className="mb-5 flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">Security Settings</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Current password</label>
              <Input type="password" placeholder="Enter current password" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">New password</label>
              <Input type="password" placeholder="Enter new password" />
            </div>
            <Button type="button">
              <KeyRound className="h-4 w-4" />
              Update password
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold">Appearance</h2>
          <p className="mt-2 text-sm text-muted">Switch between light and dark mode across the whole app.</p>
          <div className="mt-6 flex items-center justify-between rounded-md border border-border bg-background p-4">
            <div>
              <p className="text-sm font-semibold">Theme</p>
              <p className="text-sm text-muted">Saved locally for portfolio preview.</p>
            </div>
            <ThemeToggle />
          </div>
        </Card>
      </div>
    </div>
  );
}
