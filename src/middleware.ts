import NextAuth from "next-auth";
import type { NextFetchEvent, NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { createAuthConfig } from "@/lib/auth/auth.config";

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/teacher",
  "/student",
  "/parent",
] as const;

function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  const { auth } = NextAuth(createAuthConfig(request));

  const handler = auth((req, _event: NextFetchEvent) => {
    void _event;
    const { pathname: innerPath, search } = req.nextUrl;
    const isLoggedIn = Boolean(req.auth?.user);

    if (isProtectedPath(innerPath) && !isLoggedIn) {
      const loginUrl = new URL("/login", req.nextUrl);
      const requestedPath = `${innerPath}${search}`;
      if (requestedPath.startsWith("/") && !requestedPath.startsWith("//")) {
        loginUrl.searchParams.set("callbackUrl", requestedPath);
      }
      return NextResponse.redirect(loginUrl);
    }

    if (
      (innerPath === "/login" || innerPath.startsWith("/login/")) &&
      isLoggedIn
    ) {
      return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
    }

    return NextResponse.next();
  });

  return handler(request, event);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
