"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Card } from "@/components/ui/card";
import { deviceData, growthData, revenueData, trafficSources } from "@/data/mock";

const colors = ["#2563eb", "#10b981", "#f59e0b", "#ef4444"];

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-md border border-border bg-surface px-3 py-2 text-sm shadow-soft">
      <p className="font-semibold">{label}</p>
      {payload.map((item: any) => (
        <p key={item.name} className="text-muted">
          {item.name}: {item.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

export function RevenueChart() {
  return (
    <Card className="min-h-96">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Revenue Overview</h2>
          <p className="text-sm text-muted">Monthly recurring revenue against target</p>
        </div>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.18} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
            <Tooltip content={<ChartTooltip />} />
            <Area type="monotone" dataKey="revenue" stroke="#2563eb" fill="url(#revenueFill)" strokeWidth={3} />
            <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function GrowthChart() {
  return (
    <Card className="min-h-96">
      <h2 className="text-lg font-semibold">User Growth</h2>
      <p className="mb-5 text-sm text-muted">Active user growth across the last seven months</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={growthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.18} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="users" fill="#2563eb" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function TrafficPieChart() {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Traffic Sources</h2>
      <p className="mb-5 text-sm text-muted">Acquisition mix by channel</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={trafficSources} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={4}>
              {trafficSources.map((entry, index) => (
                <Cell key={entry.name} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {trafficSources.map((source, index) => (
          <div key={source.name} className="flex items-center gap-2 text-sm">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colors[index] }} />
            <span className="text-muted">{source.name}</span>
            <span className="ml-auto font-semibold">{source.value}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function DeviceChart() {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Device Analytics</h2>
      <p className="mb-5 text-sm text-muted">Sessions by device type</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={deviceData} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.18} />
            <XAxis type="number" hide />
            <YAxis dataKey="device" type="category" tickLine={false} axisLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="sessions" fill="#10b981" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function MonthlyGrowthChart() {
  return (
    <Card className="min-h-96">
      <h2 className="text-lg font-semibold">Monthly Growth Stats</h2>
      <p className="mb-5 text-sm text-muted">Revenue and user momentum in one view</p>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.18} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} />
            <Tooltip content={<ChartTooltip />} />
            <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="target" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
