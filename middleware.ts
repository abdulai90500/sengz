import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Lightweight edge-compatible middleware.
// We simply check for the presence of the NextAuth session cookie.
// The actual role-based auth is enforced server-side in each page.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check for any NextAuth session cookie
  const sessionCookie =
    request.cookies.get("authjs.session-token") ??
    request.cookies.get("__Secure-authjs.session-token") ??
    request.cookies.get("next-auth.session-token") ??
    request.cookies.get("__Secure-next-auth.session-token");

  const isLoggedIn = !!sessionCookie?.value;

  // Protect dashboard routes — require login
  if (pathname.startsWith("/dashboard") && !isLoggedIn) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Protect admin routes — require login (role check happens server-side)
  if (pathname.startsWith("/admin") && !isLoggedIn) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
