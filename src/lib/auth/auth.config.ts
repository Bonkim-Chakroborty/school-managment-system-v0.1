import type { NextAuthConfig } from "next-auth";
import type { NextRequest } from "next/server";

function isHttpsRequest(req?: NextRequest): boolean {
  const forwardedProto = req?.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0]?.trim() === "https";
  }
  if (req?.nextUrl?.protocol === "https:") {
    return true;
  }
  if (req?.url?.startsWith("https://")) {
    return true;
  }
  return (
    process.env.AUTH_URL?.startsWith("https://") === true ||
    process.env.NEXTAUTH_URL?.startsWith("https://") === true
  );
}

export function createAuthConfig(req?: NextRequest): NextAuthConfig {
  const isHttps = isHttpsRequest(req);

  const cookieOptions = isHttps
    ? {
        httpOnly: true,
        sameSite: "none" as const,
        path: "/",
        secure: true,
        partitioned: true,
      }
    : {
        httpOnly: true,
        sameSite: "lax" as const,
        path: "/",
        secure: false,
      };

  return {
    trustHost: true,
    secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
    session: {
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * 7,
    },
    pages: {
      signIn: "/login",
    },
    cookies: {
      sessionToken: {
        name: "authjs.session-token",
        options: cookieOptions,
      },
      callbackUrl: {
        name: "authjs.callback-url",
        options: cookieOptions,
      },
      csrfToken: {
        name: "authjs.csrf-token",
        options: cookieOptions,
      },
    },
    providers: [],
    callbacks: {
      jwt({ token, user }) {
        if (user) {
          token.id = user.id;
          token.email = user.email;
          token.name = user.name;
          token.roleId = user.roleId;
          token.roleName = user.roleName;
        }
        return token;
      },
      session({ session, token }) {
        if (session.user) {
          session.user.id = typeof token.id === "string" ? token.id : "";
          session.user.email =
            typeof token.email === "string" ? token.email : "";
          session.user.name = typeof token.name === "string" ? token.name : "";
          session.user.roleId =
            typeof token.roleId === "string" ? token.roleId : "";
          session.user.roleName =
            typeof token.roleName === "string" ? token.roleName : "";
        }
        return session;
      },
    },
  };
}

export const authConfig = createAuthConfig();
