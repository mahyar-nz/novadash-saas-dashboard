import { NextResponse } from "next/server";
import { registerUser, setAuthCookie, signAuthToken } from "@/lib/auth";
import { hasMongoConfig } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Name, email, and password are required." },
        { status: 400 }
      );
    }

    if (String(password).length < 8) {
      return NextResponse.json(
        { message: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    const user = await registerUser({ name, email, password });
    const token = signAuthToken({
      id: user.id,
      email: user.email,
      mode: hasMongoConfig ? "mongo" : "demo"
    });

    setAuthCookie(token);
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to create account." },
      { status: 400 }
    );
  }
}
