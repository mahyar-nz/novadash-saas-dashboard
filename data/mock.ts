import type { Customer } from "@/types";

export const kpis = [
  { label: "Total Revenue", value: "$128,430", change: "+12.8%", trend: "up" },
  { label: "Active Users", value: "24,892", change: "+8.4%", trend: "up" },
  { label: "Conversion Rate", value: "7.6%", change: "+1.2%", trend: "up" },
  { label: "New Customers", value: "1,284", change: "-2.1%", trend: "down" }
] as const;

export const revenueData = [
  { month: "Jan", revenue: 42000, target: 39000 },
  { month: "Feb", revenue: 51000, target: 47000 },
  { month: "Mar", revenue: 56000, target: 54000 },
  { month: "Apr", revenue: 69000, target: 62000 },
  { month: "May", revenue: 76000, target: 70000 },
  { month: "Jun", revenue: 91000, target: 84000 },
  { month: "Jul", revenue: 104000, target: 97000 }
];

export const growthData = [
  { month: "Jan", users: 5200 },
  { month: "Feb", users: 7600 },
  { month: "Mar", users: 9200 },
  { month: "Apr", users: 12300 },
  { month: "May", users: 15800 },
  { month: "Jun", users: 19900 },
  { month: "Jul", users: 24800 }
];

export const trafficSources = [
  { name: "Organic", value: 42 },
  { name: "Referral", value: 24 },
  { name: "Paid", value: 21 },
  { name: "Social", value: 13 }
];

export const deviceData = [
  { device: "Desktop", sessions: 18400 },
  { device: "Mobile", sessions: 14200 },
  { device: "Tablet", sessions: 4200 }
];

export const activity = [
  { event: "Stripe payout processed", user: "Finance", time: "12 min ago" },
  { event: "Enterprise plan upgraded", user: "Acme Studio", time: "46 min ago" },
  { event: "New lead captured", user: "Growth form", time: "1 hr ago" },
  { event: "Weekly report exported", user: "Maya Carter", time: "3 hrs ago" }
];

export const customers: Customer[] = [
  {
    id: "C-1048",
    name: "Avery Stone",
    email: "avery@northstar.io",
    company: "Northstar IO",
    status: "Active",
    plan: "Scale",
    revenue: "$12,400",
    joined: "Jul 01, 2026"
  },
  {
    id: "C-1047",
    name: "Jordan Lee",
    email: "jordan@orbitly.co",
    company: "Orbitly",
    status: "Trial",
    plan: "Growth",
    revenue: "$2,180",
    joined: "Jun 28, 2026"
  },
  {
    id: "C-1046",
    name: "Priya Shah",
    email: "priya@brightdesk.com",
    company: "BrightDesk",
    status: "Active",
    plan: "Enterprise",
    revenue: "$28,900",
    joined: "Jun 24, 2026"
  },
  {
    id: "C-1045",
    name: "Noah Bennett",
    email: "noah@signalworks.dev",
    company: "SignalWorks",
    status: "At Risk",
    plan: "Starter",
    revenue: "$890",
    joined: "Jun 20, 2026"
  },
  {
    id: "C-1044",
    name: "Lina Morgan",
    email: "lina@cloudline.app",
    company: "Cloudline",
    status: "Active",
    plan: "Growth",
    revenue: "$5,640",
    joined: "Jun 14, 2026"
  },
  {
    id: "C-1043",
    name: "Mateo Cruz",
    email: "mateo@atlaslabs.ai",
    company: "Atlas Labs",
    status: "Churned",
    plan: "Starter",
    revenue: "$0",
    joined: "Jun 05, 2026"
  }
];
