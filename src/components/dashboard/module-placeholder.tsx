"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { ArrowLeft, Layers, ShieldCheck } from "lucide-react";
import type { ModulePageKey } from "@/lib/i18n/dictionaries";
import { useLanguage } from "@/components/providers/language-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

export function ModulePlaceholder({
  moduleKey,
}: {
  moduleKey: ModulePageKey;
}) {
  const { t } = useLanguage();
  const { data: session } = useSession();
  const page = t.pages[moduleKey];

  return (
    <div className="space-y-6">
      <PageHeader
        title={page.title}
        description={page.scheduled}
        actions={
          session?.user ? (
            <div className="flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-foreground" />
              <span className="font-medium text-foreground">
                {session.user.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{session.user.roleName}</span>
            </div>
          ) : undefined
        }
      />
      <EmptyState
        icon={Layers}
        title={page.pending}
        description={page.desc}
        action={
          <Button asChild variant="outline">
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
              {page.back}
            </Link>
          </Button>
        }
      />
    </div>
  );
}
