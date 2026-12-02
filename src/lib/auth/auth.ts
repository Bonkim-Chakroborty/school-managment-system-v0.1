import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { createAuthConfig } from "./auth.config";
import { verifyPassword } from "./password";

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth((req) => ({
  ...createAuthConfig(req),
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const { email, password } = parsed.data;

        const user = await prisma.user.findUnique({
          where: { email },
          select: {
            id: true,
            email: true,
            name: true,
            passwordHash: true,
            isActive: true,
            deletedAt: true,
            roleId: true,
            role: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        });

        if (!user || !user.isActive || user.deletedAt !== null) {
          return null;
        }

        const isPasswordValid = await verifyPassword(
          user.passwordHash,
          password
        );
        if (!isPasswordValid) {
          return null;
        }

        await prisma.user
          .update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() },
          })
          .catch(() => undefined);

        return {
          id: user.id,
          email: user.email ?? email,
          name: user.name,
          roleId: user.role.id,
          roleName: user.role.name,
        };
      },
    }),
  ],
}));
