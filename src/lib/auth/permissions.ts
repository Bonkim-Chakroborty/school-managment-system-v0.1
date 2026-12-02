import { prisma } from "@/lib/db/prisma";
import { ForbiddenError, UnauthorizedError } from "@/lib/errors/app-error";
import { auth } from "./auth";

export async function getUserPermissions(userId: string): Promise<string[]> {
  if (!userId) {
    return [];
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      isActive: true,
      deletedAt: true,
      roleId: true,
    },
  });

  if (!user || !user.isActive || user.deletedAt !== null) {
    return [];
  }

  const rolePermissions = await prisma.rolePermission.findMany({
    where: { roleId: user.roleId },
    select: {
      permission: {
        select: { code: true },
      },
    },
  });

  return rolePermissions.map((entry) => entry.permission.code);
}

export async function hasPermission(
  userId: string,
  permissionCode: string
): Promise<boolean> {
  if (!userId || !permissionCode) {
    return false;
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      isActive: true,
      deletedAt: true,
      roleId: true,
    },
  });

  if (!user || !user.isActive || user.deletedAt !== null) {
    return false;
  }

  const match = await prisma.rolePermission.findFirst({
    where: {
      roleId: user.roleId,
      permission: {
        code: permissionCode,
      },
    },
    select: {
      permissionId: true,
    },
  });

  return match !== null;
}

export async function requirePermission(permissionCode: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new UnauthorizedError("Authentication required");
  }

  const allowed = await hasPermission(session.user.id, permissionCode);
  if (!allowed) {
    throw new ForbiddenError(`Missing required permission: ${permissionCode}`);
  }

  return session;
}
