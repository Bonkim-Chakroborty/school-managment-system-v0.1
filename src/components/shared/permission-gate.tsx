"use client";

import * as React from "react";
import { usePermissions } from "@/components/providers/auth-provider";

interface PermissionGateProps {
  permission: string;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * UI-only permission gate. Server-side actions and API routes must always enforce
 * authorization via `hasPermission` / `requirePermission` in `@/lib/auth/permissions`.
 */
export function PermissionGate({
  permission,
  fallback = null,
  children,
}: PermissionGateProps) {
  const { hasPermission, isLoading } = usePermissions();

  if (isLoading) {
    return null;
  }

  if (!hasPermission(permission)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
