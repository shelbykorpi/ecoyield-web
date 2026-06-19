import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "ey_investor_session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Pass through admin routes (they have their own auth) and investor login routes
  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api/admin") ||
    pathname.startsWith("/investor-login") ||
    pathname.startsWith("/api/investor-login")
  ) {
    return NextResponse.next();
  }

  // If no password is configured, site is open
  const investorPassword = process.env.INVESTOR_PASSWORD;
  if (!investorPassword) {
    return NextResponse.next();
  }

  // Validate the session cookie
  const sessionCookie = request.cookies.get(COOKIE_NAME)?.value;
  const expectedToken = await computeToken(investorPassword);

  if (sessionCookie === expectedToken) {
    return NextResponse.next();
  }

  // Redirect to the investor login page
  const loginUrl = new URL("/investor-login", request.url);
  if (pathname !== "/") {
    loginUrl.searchParams.set("next", pathname);
  }
  return NextResponse.redirect(loginUrl);
}

async function computeToken(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const secret = process.env.INVESTOR_COOKIE_SECRET ?? "ecoyield-investor-v1";
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(password));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.svg|.*\\.webp|.*\\.ico).*)",
  ],
};
