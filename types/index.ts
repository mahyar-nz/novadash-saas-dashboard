export type AppUser = {
  id: string;
  name: string;
  email: string;
  company?: string;
  role?: string;
  createdAt?: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  status: "Active" | "Trial" | "At Risk" | "Churned";
  plan: "Starter" | "Growth" | "Scale" | "Enterprise";
  revenue: string;
  joined: string;
};
