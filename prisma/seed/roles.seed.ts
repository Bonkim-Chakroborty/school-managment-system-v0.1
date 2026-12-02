import type { PrismaClient } from "@prisma/client";
import { DEFAULT_ROLES } from "../../src/lib/constants/roles";

export async function seedRoles(prisma: PrismaClient): Promise<{
  created: number;
  updated: number;
  total: number;
}> {
  const existing = await prisma.role.findMany({
    select: { name: true },
  });
  const existingNames = new Set(existing.map((item) => item.name));

  let created = 0;
  let updated = 0;

  for (const roleDef of DEFAULT_ROLES) {
    const role = await prisma.role.upsert({
      where: { name: roleDef.name },
      create: {
        name: roleDef.name,
        nameBn: roleDef.nameBn,
        description: roleDef.description,
        isSystem: roleDef.isSystem,
      },
      update: {
        nameBn: roleDef.nameBn,
        description: roleDef.description,
        isSystem: roleDef.isSystem,
      },
    });

    if (existingNames.has(roleDef.name)) {
      updated += 1;
    } else {
      created += 1;
    }

    const permissions =
      roleDef.permissionCodes === "*"
        ? await prisma.permission.findMany({ select: { id: true } })
        : await prisma.permission.findMany({
            where: { code: { in: roleDef.permissionCodes } },
            select: { id: true },
          });

    await prisma.rolePermission.deleteMany({
      where: { roleId: role.id },
    });

    if (permissions.length > 0) {
      await prisma.rolePermission.createMany({
        data: permissions.map((perm) => ({
          roleId: role.id,
          permissionId: perm.id,
        })),
      });
    }

    console.info(
      `[Roles] ${role.name}: attached ${permissions.length} permissions`
    );
  }

  return { created, updated, total: DEFAULT_ROLES.length };
}
