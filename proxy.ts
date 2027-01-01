import { NextRequest, NextResponse } from "next/server";

// Only a quick redirect for visitors without a session. The real checks are in
// getUserFromCookie (every /roles page) and in the back end (every API call).
export function proxy(req: NextRequest) {
  if (!req.cookies.get("token")?.value) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/roles/:path*"],
};
