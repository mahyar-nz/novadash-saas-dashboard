import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { connectDB, hasMongoConfig } from "@/lib/db";
import { createDemoUser, findDemoUser, sanitizeDemoUser } from "@/lib/demo-store";
import User from "@/models/User";
import type { AppUser } from "@/types";

const COOKIE_NAME = "novadash_token";
const DEMO_SECRET = "novadash-demo-secret-change-me";

type TokenPayload = {
  id: string;
  email: string;
  mode?: "demo" | "mongo";
};

export function getJwtSecret() {
  return process.env.JWT_SECRET || DEMO_SECRET;
}

export function signAuthToken(payload: TokenPayload) {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: "7d" });
}

export function verifyAuthToken(token: string) {
  try {
    return jwt.verify(token, getJwtSecret()) as TokenPayload;
  } catch {
    return null;
  }
}

export function setAuthCookie(token: string) {
  cookies().set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
}

export function clearAuthCookie() {
  cookies().delete(COOKIE_NAME);
}

export function getAuthCookie() {
  return cookies().get(COOKIE_NAME)?.value;
}

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
}): Promise<AppUser> {
  if (hasMongoConfig) {
    await connectDB();
    const existing = await User.findOne({ email: input.email.toLowerCase() });
    if (existing) {
      throw new Error("An account with this email already exists.");
    }

    const password = await bcrypt.hash(input.password, 10);
    const user = await User.create({
      name: input.name,
      email: input.email,
      password
    });

    return sanitizeMongoUser(user);
  }

  return sanitizeDemoUser(await createDemoUser(input));
}

export async function authenticateUser(email: string, password: string) {
  if (hasMongoConfig) {
    await connectDB();
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new Error("Invalid email or password.");
    }

    return sanitizeMongoUser(user);
  }

  const demoUser = await findDemoUser(email);
  if (!demoUser || !(await bcrypt.compare(password, demoUser.password))) {
    throw new Error("Invalid email or password.");
  }

  return sanitizeDemoUser(demoUser);
}

export async function getCurrentUser(): Promise<AppUser | null> {
  const token = getAuthCookie();
  if (!token) {
    return null;
  }

  const payload = verifyAuthToken(token);
  if (!payload) {
    return null;
  }

  if (payload.mode === "mongo" && hasMongoConfig) {
    await connectDB();
    const user = await User.findById(payload.id);
    return user ? sanitizeMongoUser(user) : null;
  }

  const demoUser = await findDemoUser(payload.email);
  return demoUser ? sanitizeDemoUser(demoUser) : null;
}

function sanitizeMongoUser(user: {
  _id: unknown;
  name: string;
  email: string;
  company?: string;
  role?: string;
  createdAt?: Date;
}): AppUser {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    company: user.company,
    role: user.role,
    createdAt: user.createdAt?.toISOString()
  };
}

export const authCookieName = COOKIE_NAME;
