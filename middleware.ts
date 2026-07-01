import { NextResponse, type NextRequest } from "next/server";
const authCookieName = "novadash_token";

const protectedRoutes = [
  "/dashboard",
  "/analytics",
  "/customers",
  "/profile",
  "/settings"
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));

  if (!isProtected) {
    return NextResponse.next();
  }

  const token = request.cookies.get(authCookieName)?.value;
  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/analytics/:path*", "/customers/:path*", "/profile/:path*", "/settings/:path*"]
};
