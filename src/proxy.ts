import { NextResponse, type NextRequest } from "next/server";
import { WORK_PAGES } from "@/content/clients";

const PAGES = new Set(WORK_PAGES.map((c) => c.id));
/** Prerendered placeholder that returns a real 404 (see src/app/work/[id]/page.tsx). */
const NOT_FOUND = "/work/__none__";

// /work/<id> for an id without a page would otherwise render "Page not found" with a 200 status (Cache
// Components renders unknown params at request time, and `dynamicParams` isn't available). Send those to
// the placeholder, which returns a real 404.
export function proxy(request: NextRequest) {
  const id = request.nextUrl.pathname.split("/")[2];
  if (id && id !== "__none__" && !PAGES.has(id)) {
    return NextResponse.rewrite(new URL(NOT_FOUND, request.url));
  }
}

export const config = { matcher: ["/work/:id"] };
