"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Globe,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

export function LandingContent() {
  const { language, setLanguage, t } = useLanguage();
  const copy = t.pages.landing;
  const fontClass = language === "bn" ? "font-bangla" : "font-sans";

  const pillars = [
    {
      key: "academic",
      title: copy.pillars.academic.title,
      description: copy.pillars.academic.description,
      icon: BookOpen,
    },
    {
      key: "lifecycle",
      title: copy.pillars.lifecycle.title,
      description: copy.pillars.lifecycle.description,
      icon: GraduationCap,
    },
    {
      key: "finance",
      title: copy.pillars.finance.title,
      description: copy.pillars.finance.description,
      icon: Calendar,
    },
    {
      key: "governance",
      title: copy.pillars.governance.title,
      description: copy.pillars.governance.description,
      icon: ShieldCheck,
    },
  ] as const;

  return (
    <div
      className={cn(
        "flex min-h-screen flex-col bg-background text-foreground",
        fontClass
      )}
    >
      <header className="border-b bg-background">
        <div className="container flex h-16 items-center justify-between gap-8">
          <Link
            href="/"
            className="text-base font-semibold tracking-tight whitespace-nowrap shrink-0"
          >
            {copy.schoolName}
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex"
          >
            <a
              href="#overview"
              className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
            >
              {copy.navOverview}
            </a>
            <a
              href="#modules"
              className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
            >
              {copy.navModules}
            </a>
            <Link
              href="/dashboard"
              className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
            >
              {copy.navDashboard}
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "bn" : "en")}
              aria-label={t.header.selectLanguage}
              className="gap-1.5 px-2.5 whitespace-nowrap shrink-0"
            >
              <Globe className="h-4 w-4" />
              <span className="text-xs font-medium">
                {language === "bn" ? "বাং" : "EN"}
              </span>
            </Button>
            <Button asChild size="sm" className="whitespace-nowrap shrink-0">
              <Link href="/dashboard">
                {copy.openDashboard}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section id="overview" className="container py-16 md:py-24">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm font-medium text-muted-foreground">
              {copy.kicker}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {copy.headline}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {copy.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  {copy.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Link
                href="/dashboard"
                className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {copy.secondaryLink}
              </Link>
            </div>
          </div>
        </section>

        <section id="modules" className="border-t bg-muted/30 py-16">
          <div className="container space-y-8">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                {copy.pillarsTitle}
              </h2>
              <p className="text-sm text-muted-foreground">
                {copy.pillarsSubtitle}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.key}
                    className="space-y-3 rounded-lg border bg-card p-6"
                  >
                    <Icon className="h-5 w-5 text-foreground" />
                    <h3 className="text-base font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="container flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>{copy.footerLeft}</p>
          <p>{copy.footerRight}</p>
        </div>
      </footer>
    </div>
  );
}
