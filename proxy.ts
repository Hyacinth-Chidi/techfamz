import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // The Developer TID ended in 2027. "Gone" makes search engines forget these addresses sooner than "not found".
  if (/^\/(identity|tid)(\/|$)/.test(pathname)) return NextResponse.rewrite(new URL("/gone", req.url), { status: 410 });

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // Protect /admin routes, except the sign-in and password-reset pages
  const isPublicAdminPage = ["/admin/login", "/admin/forgot-password", "/admin/reset-password"].some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
  if (pathname.startsWith("/admin") && !isPublicAdminPage) {
    if (!token) {
      const url = new URL("/admin/login", req.url);
      url.searchParams.set("callbackUrl", encodeURI(req.url));
      return NextResponse.redirect(url);
    }
  }

  // If logged in, don't let them see the login page
  if (pathname === "/admin/login" && token) {
    return NextResponse.redirect(new URL("/admin", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/identity/:path*", "/tid/:path*"],
};
