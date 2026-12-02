"use client";

import * as React from "react";
import { SessionProvider, useSession } from "next-auth/react";

interface PermissionsContextValue {
  permissions: string[];
  isLoading: boolean;
  hasPermission: (permissionCode: string) => boolean;
}

const PermissionsContext = React.createContext<PermissionsContextValue>({
  permissions: [],
  isLoading: false,
  hasPermission: () => false,
});

function PermissionsStateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { status, data } = useSession();
  const userId = data?.user?.id ?? "";
  const [permissions, setPermissions] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  React.useEffect(() => {
    let active = true;

    if (status !== "authenticated" || !userId) {
      setPermissions([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    fetch("/api/auth/permissions", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) {
          return [] as string[];
        }
        const json = (await res.json()) as { permissions?: unknown };
        if (Array.isArray(json.permissions)) {
          return json.permissions.filter(
            (item): item is string => typeof item === "string"
          );
        }
        return [] as string[];
      })
      .then((list) => {
        if (active) {
          setPermissions(list);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setPermissions([]);
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [status, userId]);

  const permissionSet = React.useMemo(
    () => new Set(permissions),
    [permissions]
  );

  const hasPermission = React.useCallback(
    (permissionCode: string) => permissionSet.has(permissionCode),
    [permissionSet]
  );

  const value = React.useMemo<PermissionsContextValue>(
    () => ({
      permissions,
      isLoading,
      hasPermission,
    }),
    [permissions, isLoading, hasPermission]
  );

  return (
    <PermissionsContext.Provider value={value}>
      {children}
    </PermissionsContext.Provider>
  );
}

export function usePermissions() {
  return React.useContext(PermissionsContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <PermissionsStateProvider>{children}</PermissionsStateProvider>
    </SessionProvider>
  );
}
