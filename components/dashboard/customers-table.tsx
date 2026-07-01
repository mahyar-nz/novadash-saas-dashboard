"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { customers } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";

export function CustomersTable() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return customers.filter((customer) =>
      [customer.name, customer.email, customer.company, customer.status, customer.plan]
        .join(" ")
        .toLowerCase()
        .includes(normalized)
    );
  }, [query]);

  return (
    <Card>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Customer Directory</h2>
          <p className="text-sm text-muted">Search customers, plans, and lifecycle status</p>
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input value={query} onChange={(event) => setQuery(event.target.value)} className="pl-9" placeholder="Search customers..." />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No customers found" description="Try a different name, company, status, or plan." />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase text-muted">
              <tr className="border-b border-border">
                <th className="py-3 font-semibold">Customer</th>
                <th className="py-3 font-semibold">Company</th>
                <th className="py-3 font-semibold">Status</th>
                <th className="py-3 font-semibold">Plan</th>
                <th className="py-3 font-semibold">Revenue</th>
                <th className="py-3 font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr key={customer.id} className="border-b border-border last:border-0">
                  <td className="py-4">
                    <p className="font-semibold">{customer.name}</p>
                    <p className="text-xs text-muted">{customer.email}</p>
                  </td>
                  <td className="py-4 text-muted">{customer.company}</td>
                  <td className="py-4">
                    <Badge tone={customer.status}>{customer.status}</Badge>
                  </td>
                  <td className="py-4 text-muted">{customer.plan}</td>
                  <td className="py-4 font-semibold">{customer.revenue}</td>
                  <td className="py-4 text-muted">{customer.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <p className="text-sm text-muted">Showing {filtered.length} of {customers.length} customers</p>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" disabled>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-white">1</span>
          <Button variant="secondary" size="sm" disabled>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
