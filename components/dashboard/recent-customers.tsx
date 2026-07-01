import { customers } from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function RecentCustomers() {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Recent Customers</h2>
      <p className="mb-4 text-sm text-muted">Latest accounts added to NovaDash</p>
      <div className="space-y-4">
        {customers.slice(0, 4).map((customer) => (
          <div key={customer.id} className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-primary/10 text-center text-sm font-bold leading-10 text-primary">
              {customer.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{customer.name}</p>
              <p className="truncate text-xs text-muted">{customer.company}</p>
            </div>
            <Badge tone={customer.status}>{customer.status}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
