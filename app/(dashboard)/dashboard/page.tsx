import { ActivityTable } from "@/components/dashboard/activity-table";
import { GrowthChart, RevenueChart } from "@/components/dashboard/charts";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { RecentCustomers } from "@/components/dashboard/recent-customers";
import { kpis } from "@/data/mock";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Overview</p>
          <h1 className="text-3xl font-black tracking-tight">Dashboard</h1>
          <p className="mt-2 text-muted">Revenue, growth, customer activity, and account health at a glance.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <RevenueChart />
        <GrowthChart />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ActivityTable />
        <RecentCustomers />
      </div>
    </div>
  );
}
