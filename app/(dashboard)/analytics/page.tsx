import {
  DeviceChart,
  MonthlyGrowthChart,
  RevenueChart,
  TrafficPieChart
} from "@/components/dashboard/charts";
import { Card } from "@/components/ui/card";

const stats = [
  { label: "MRR", value: "$104k", note: "+18.2% from last month" },
  { label: "Sessions", value: "36.8k", note: "42% from organic search" },
  { label: "Activation", value: "64.5%", note: "+4.1% after onboarding update" },
  { label: "Churn", value: "2.8%", note: "0.6% below target" }
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Insights</p>
        <h1 className="text-3xl font-black tracking-tight">Analytics</h1>
        <p className="mt-2 text-muted">A deeper look at revenue, acquisition channels, devices, and growth.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-3 text-2xl font-black">{stat.value}</p>
            <p className="mt-2 text-sm text-muted">{stat.note}</p>
          </Card>
        ))}
      </div>

      <RevenueChart />

      <div className="grid gap-6 xl:grid-cols-2">
        <TrafficPieChart />
        <DeviceChart />
      </div>

      <MonthlyGrowthChart />
    </div>
  );
}
