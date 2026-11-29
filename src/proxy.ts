import { NextResponse, type NextRequest } from "next/server";
import { SHOWN_CLIENTS } from "@/content/clients";

const SHOWN = new Set(SHOWN_CLIENTS.map((c) => c.id));
/** Prerendered placeholder that returns a real 404 (see src/app/work/[id]/page.tsx). */
const NOT_FOUND = "/work/__none__";

export function proxy(request: NextRequest) {
  const [, section, id] = request.nextUrl.pathname.split("/");

  // The private client preview (/lab/clients) lists hidden clients. Production deployments (the public
  // vercel.app address and, later, blueoasis.me) never serve it; local runs and Vercel preview
  // deployments (behind Vercel's login) keep it for the founders.
  if (section === "lab") {
    return process.env.VERCEL_ENV === "production" ? NextResponse.rewrite(new URL(NOT_FOUND, request.url)) : undefined;
  }

  // /work/<id> for a client that isn't shown (or doesn't exist) would otherwise render "Page not found"
  // with a 200 status (Cache Components renders unknown params at request time, and `dynamicParams` isn't
  // available). Send those to the placeholder, which returns a real 404.
  if (id && id !== "__none__" && !SHOWN.has(id)) {
    return NextResponse.rewrite(new URL(NOT_FOUND, request.url));
  }
}

export const config = { matcher: ["/work/:id", "/lab/:path*"] };
