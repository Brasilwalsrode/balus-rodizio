import { NextRequest, NextResponse } from "next/server";
import {
  isAdminAuthorized,
  unauthorizedResponse,
} from "@/lib/admin-auth";

export function proxy(request: NextRequest) {
  if (!isAdminAuthorized(request)) {
    return unauthorizedResponse();
  }

  const response = NextResponse.next();

  response.headers.set(
    "Cache-Control",
    "private, no-store, max-age=0"
  );

  response.headers.set(
    "X-Robots-Tag",
    "noindex, nofollow"
  );

  return response;
}

export const config = {
  matcher: ["/buchungsanfragen/verwalten/:path*"],
};
