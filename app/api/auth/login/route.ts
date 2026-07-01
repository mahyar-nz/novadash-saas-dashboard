import { NextResponse } from "next/server";
import { authenticateUser, setAuthCookie, signAuthToken } from "@/lib/auth";
import { hasMongoConfig } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required." },
        { status: 400 }
      );
    }

    const user = await authenticateUser(email, password);
    const token = signAuthToken({
      id: user.id,
      email: user.email,
      mode: hasMongoConfig ? "mongo" : "demo"
    });

    setAuthCookie(token);
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to sign in." },
      { status: 401 }
    );
  }
}
