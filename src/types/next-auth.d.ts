import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    email: string;
    name: string;
    roleId: string;
    roleName: string;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      roleId: string;
      roleName: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    email?: string | null;
    name?: string | null;
    roleId?: string;
    roleName?: string;
  }
}
