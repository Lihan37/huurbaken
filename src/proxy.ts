import { NextRequest, NextResponse } from "next/server";
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/")
    return NextResponse.redirect(new URL("/nl", request.url));
  const headers = new Headers(request.headers);
  headers.set(
    "x-locale",
    request.nextUrl.pathname.split("/")[1] === "en" ? "en" : "nl",
  );
  return NextResponse.next({ request: { headers } });
}
export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
