"use client";

import { Banknote, GraduationCap, ShieldCheck, UserCheck } from "lucide-react";
import { useSession } from "next-auth/react";
import { useLanguage } from "@/components/providers/language-provider";
import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function DashboardOverview() {
  const { t } = useLanguage();
  const { data: session } = useSession();

  const stats = [
    {
      key: "students",
      label: t.dashboard.stats.students.label,
      value: t.dashboard.stats.students.value,
      caption: t.dashboard.stats.students.caption,
      icon: GraduationCap,
    },
    {
      key: "teachers",
      label: t.dashboard.stats.teachers.label,
      value: t.dashboard.stats.teachers.value,
      caption: t.dashboard.stats.teachers.caption,
      icon: UserCheck,
    },
    {
      key: "fees",
      label: t.dashboard.stats.fees.label,
      value: t.dashboard.stats.fees.value,
      caption: t.dashboard.stats.fees.caption,
      icon: Banknote,
    },
  ] as const;

  const pageCopy = t.pages.dashboard;

  return (
    <div className="space-y-6">
      <PageHeader
        title={pageCopy.title}
        description={pageCopy.subtitle}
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.key} className="border shadow-none">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold tracking-tight tabular-nums">
                  {stat.value}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.caption}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="border shadow-none">
        <CardHeader>
          <CardTitle className="text-base">{pageCopy.welcome}</CardTitle>
          <CardDescription>{pageCopy.note}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>{pageCopy.foundationBody}</p>
          {session?.user && (
            <p className="text-xs">
              {t.auth.signedInAs}:{" "}
              <span className="font-medium text-foreground">
                {session.user.name}
              </span>{" "}
              ({t.auth.roleLabel}:{" "}
              <span className="font-medium text-foreground">
                {session.user.roleName}
              </span>
              )
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
