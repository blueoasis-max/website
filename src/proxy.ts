import { NextResponse, type NextRequest } from "next/server";
import { SHOWN_CLIENTS } from "@/content/clients";

// /work/<id> for a client that isn't shown (or doesn't exist) would otherwise render "Page not found"
// with a 200 status (Cache Components renders unknown params at request time, and `dynamicParams` isn't
// available). Send those to the prerendered placeholder, which returns a real 404.
const SHOWN = new Set(SHOWN_CLIENTS.map((c) => c.id));
const NOT_FOUND = "/work/__none__";

export function proxy(request: NextRequest) {
  const id = request.nextUrl.pathname.split("/")[2];
  if (id && id !== "__none__" && !SHOWN.has(id)) {
    return NextResponse.rewrite(new URL(NOT_FOUND, request.url));
  }
}

export const config = { matcher: "/work/:id" };
