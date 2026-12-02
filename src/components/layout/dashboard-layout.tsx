"use client";

import * as React from "react";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils/cn";
import { Header } from "./header";
import { Sidebar } from "./sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  schoolName?: string;
}

export function DashboardLayout({
  children,
  schoolName = "School Management System",
}: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { language } = useLanguage();
  const fontClass = language === "bn" ? "font-bangla" : "font-sans";

  return (
    <div className={cn("flex min-h-screen bg-background", fontClass)}>
      <Sidebar
        schoolName={schoolName}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onMobileOpenChange={setMobileOpen}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className={cn("flex-1 p-4 md:p-6 lg:p-8", fontClass)}>
          {children}
        </main>
      </div>
    </div>
  );
}
