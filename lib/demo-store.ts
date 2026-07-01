import bcrypt from "bcryptjs";
import type { AppUser } from "@/types";

const demoPasswordHash = bcrypt.hashSync("Demo1234", 10);

type DemoRecord = AppUser & {
  password: string;
};

const users = new Map<string, DemoRecord>([
  [
    "demo@novadash.com",
    {
      id: "demo-user",
      name: "Maya Carter",
      email: "demo@novadash.com",
      password: demoPasswordHash,
      company: "NovaDash Labs",
      role: "Founder",
      createdAt: new Date("2026-01-08").toISOString()
    }
  ]
]);

export async function findDemoUser(email: string) {
  return users.get(email.toLowerCase()) ?? null;
}

export async function createDemoUser(input: {
  name: string;
  email: string;
  password: string;
}) {
  const key = input.email.toLowerCase();
  if (users.has(key)) {
    throw new Error("An account with this email already exists.");
  }

  const record: DemoRecord = {
    id: `demo-${Date.now()}`,
    name: input.name,
    email: key,
    password: await bcrypt.hash(input.password, 10),
    company: "NovaDash Labs",
    role: "Dashboard Owner",
    createdAt: new Date().toISOString()
  };

  users.set(key, record);
  return record;
}

export function sanitizeDemoUser(user: DemoRecord): AppUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    company: user.company,
    role: user.role,
    createdAt: user.createdAt
  };
}
