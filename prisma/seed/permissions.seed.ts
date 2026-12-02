import type { PrismaClient } from "@prisma/client";
import { ALL_PERMISSIONS } from "../../src/lib/constants/permissions";

export async function seedPermissions(prisma: PrismaClient): Promise<{
  created: number;
  updated: number;
  total: number;
}> {
  const existing = await prisma.permission.findMany({
    select: { code: true },
  });
  const existingCodes = new Set(existing.map((item) => item.code));

  let created = 0;
  let updated = 0;

  for (const perm of ALL_PERMISSIONS) {
    await prisma.permission.upsert({
      where: { code: perm.code },
      create: {
        code: perm.code,
        module: perm.module,
        action: perm.action,
        description: perm.description,
      },
      update: {
        module: perm.module,
        action: perm.action,
        description: perm.description,
      },
    });

    if (existingCodes.has(perm.code)) {
      updated += 1;
    } else {
      created += 1;
    }
  }

  console.info(
    `[Permissions] Total: ${ALL_PERMISSIONS.length} (created: ${created}, updated: ${updated})`
  );

  return { created, updated, total: ALL_PERMISSIONS.length };
}
