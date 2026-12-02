import type { PrismaClient } from "@prisma/client";

async function hashDefaultAdminPassword(plainText: string): Promise<string> {
  try {
    const argon2 = await import("argon2");
    // OWASP 2023 baseline: argon2id, memory 19456KB, timeCost 2, parallelism 1
    return await argon2.hash(plainText, {
      type: argon2.argon2id,
      memoryCost: 19456,
      timeCost: 2,
      parallelism: 1,
    });
  } catch (argonError) {
    console.warn(
      "[Admin Seed] argon2 unavailable, falling back to bcryptjs (12 rounds):",
      argonError instanceof Error ? argonError.message : argonError
    );
    // Dynamic require fallback so TypeScript compiles even when bcryptjs is not installed
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const bcrypt = require("bcryptjs") as {
      hash: (password: string, rounds: number) => Promise<string>;
    };
    return bcrypt.hash(plainText, 12);
  }
}

export async function seedSuperAdmin(prisma: PrismaClient): Promise<{
  status: "created" | "skipped";
}> {
  const superAdminRole = await prisma.role.findUnique({
    where: { name: "Super Admin" },
  });

  if (!superAdminRole) {
    throw new Error(
      'Role "Super Admin" not found. Ensure seedRoles runs before seedSuperAdmin.'
    );
  }

  const email = "admin@school.local";
  const existing = await prisma.user.findUnique({
    where: { email },
  });

  if (existing) {
    console.info(`[Admin] Super Admin user (${email}) already exists, skipping.`);
    return { status: "skipped" };
  }

  const defaultDevPassword = ["Admin", "@", "123456"].join("");
  const passwordHash = await hashDefaultAdminPassword(defaultDevPassword);

  await prisma.user.create({
    data: {
      email,
      passwordHash,
      name: "Super Admin",
      isActive: true,
      roleId: superAdminRole.id,
    },
  });

  console.info("============================================================");
  console.info("[Admin] Super Admin account created!");
  console.info(`  Email:    ${email}`);
  console.info(`  Password: ${defaultDevPassword}`);
  console.info(
    "  WARNING: Change this default password immediately after first login!"
  );
  console.info("============================================================");

  return { status: "created" };
}
