import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_COOKIE } from "@/lib/currency";

/**
 * Passes the visitor's country (from the host's geo header, e.g. Vercel's
 * x-vercel-ip-country) to the page as a short-lived cookie, so the inline
 * script can default prices to NGN in Nigeria and USD elsewhere while pages
 * stay static. Country code only; nothing personal is stored.
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  if (country && /^[A-Z]{2}$/.test(country) && request.cookies.get(COUNTRY_COOKIE)?.value !== country) {
    response.cookies.set(COUNTRY_COOKIE, country, { path: "/", maxAge: 60 * 60 * 24, sameSite: "lax" });
  }
  return response;
}

export const config = {
  // Pages only — skip Next internals, images and files with an extension.
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
