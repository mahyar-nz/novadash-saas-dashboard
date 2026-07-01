import { CustomersTable } from "@/components/dashboard/customers-table";

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Accounts</p>
        <h1 className="text-3xl font-black tracking-tight">Customers</h1>
        <p className="mt-2 text-muted">A responsive customer table with search, badges, and pagination styling.</p>
      </div>
      <CustomersTable />
    </div>
  );
}
