"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useTheme } from "next-themes";
import {
  Award,
  Banknote,
  Bell,
  BookOpen,
  Building2,
  Bus,
  Calendar,
  CalendarClock,
  ClipboardCheck,
  DatabaseBackup,
  FileSpreadsheet,
  FileText,
  Globe,
  GraduationCap,
  Grid2x2,
  HardDrive,
  History,
  LayoutDashboard,
  LogOut,
  Monitor,
  Moon,
  NotebookPen,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Receipt,
  School,
  Settings,
  ShieldCheck,
  Sun,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { useLanguage } from "@/components/providers/language-provider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type SectionKey = keyof Dictionary["sidebar"]["sections"];
type ItemKey = keyof Dictionary["sidebar"]["items"];

interface NavItem {
  key: ItemKey;
  href: string;
  icon: LucideIcon;
}

interface NavSection {
  key: SectionKey;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    key: "main",
    items: [
      { key: "dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    key: "academic",
    items: [
      { key: "sessions", href: "/dashboard/sessions", icon: Calendar },
      { key: "classes", href: "/dashboard/classes", icon: Building2 },
      { key: "sections", href: "/dashboard/sections", icon: Grid2x2 },
      { key: "subjects", href: "/dashboard/subjects", icon: BookOpen },
      { key: "routine", href: "/dashboard/routine", icon: CalendarClock },
    ],
  },
  {
    key: "people",
    items: [
      { key: "students", href: "/dashboard/students", icon: GraduationCap },
      { key: "teachers", href: "/dashboard/teachers", icon: UserCheck },
      { key: "staff", href: "/dashboard/staff", icon: Users },
      { key: "admissions", href: "/dashboard/admissions", icon: UserPlus },
    ],
  },
  {
    key: "exams",
    items: [
      { key: "exams", href: "/dashboard/exams", icon: FileText },
      { key: "marks", href: "/dashboard/marks", icon: ClipboardCheck },
      { key: "results", href: "/dashboard/results", icon: Award },
      { key: "promotion", href: "/dashboard/promotion", icon: TrendingUp },
    ],
  },
  {
    key: "finance",
    items: [
      { key: "feeStructure", href: "/dashboard/fee-structure", icon: FileSpreadsheet },
      { key: "feeCollection", href: "/dashboard/fee-collection", icon: Banknote },
      { key: "payments", href: "/dashboard/payments", icon: Receipt },
      { key: "accounts", href: "/dashboard/accounts", icon: Wallet },
      { key: "payroll", href: "/dashboard/payroll", icon: HardDrive },
    ],
  },
  {
    key: "resources",
    items: [
      { key: "library", href: "/dashboard/library", icon: BookOpen },
      { key: "inventory", href: "/dashboard/inventory", icon: Package },
      { key: "transport", href: "/dashboard/transport", icon: Bus },
    ],
  },
  {
    key: "communication",
    items: [
      { key: "notices", href: "/dashboard/notices", icon: Bell },
      { key: "events", href: "/dashboard/events", icon: Calendar },
      { key: "homework", href: "/dashboard/homework", icon: NotebookPen },
    ],
  },
  {
    key: "system",
    items: [
      { key: "users", href: "/dashboard/users", icon: Users },
      { key: "roles", href: "/dashboard/roles", icon: ShieldCheck },
      { key: "settings", href: "/dashboard/settings", icon: Settings },
      { key: "auditLogs", href: "/dashboard/audit-logs", icon: History },
      { key: "backup", href: "/dashboard/backup", icon: DatabaseBackup },
    ],
  },
];

interface SidebarProps {
  schoolName?: string;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
}

function SidebarNavContent({
  schoolName,
  collapsed,
  onToggleCollapse,
  onNavigate,
  isMobile = false,
}: {
  schoolName: string;
  collapsed: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
  isMobile?: boolean;
}) {
  const pathname = usePathname();
  const { setTheme, theme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isSigningOut, setIsSigningOut] = React.useState(false);
  const isCollapsed = !isMobile && collapsed;
  const displaySchoolName =
    language === "bn" ? t.sidebar.schoolName : schoolName;
  const toggleLanguage = () => {
    setLanguage(language === "en" ? "bn" : "en");
  };
  const handleSignOut = async () => {
    setIsSigningOut(true);
    await signOut({ callbackUrl: "/login" });
  };

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
        <div
          className={cn(
            "flex h-14 items-center border-b border-sidebar-border px-3",
            isCollapsed ? "justify-center" : "justify-between gap-2"
          )}
        >
          {!isCollapsed && (
            <Link
              href="/dashboard"
              onClick={onNavigate}
              className="flex min-w-0 items-center gap-2 font-semibold tracking-tight text-sidebar-foreground"
            >
              <School className="h-5 w-5 shrink-0" />
              <span className="truncate text-sm">{displaySchoolName}</span>
            </Link>
          )}
          {!isMobile && onToggleCollapse && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onToggleCollapse}
              aria-label={
                isCollapsed
                  ? t.sidebar.expandSidebar
                  : t.sidebar.collapseSidebar
              }
              className="h-8 w-8 shrink-0"
            >
              {isCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>

        <ScrollArea className="flex-1 py-3">
          <nav aria-label="Sidebar Navigation" className="space-y-4 px-2">
            {NAV_SECTIONS.map((section) => (
              <div key={section.key} className="space-y-1">
                {!isCollapsed && (
                  <p className="px-2.5 pb-1 text-xs font-medium text-muted-foreground">
                    {t.sidebar.sections[section.key]}
                  </p>
                )}
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const label = t.sidebar.items[item.key];
                    const isActive =
                      item.href === "/dashboard"
                        ? pathname === "/dashboard"
                        : pathname === item.href ||
                          pathname.startsWith(`${item.href}/`);

                    const linkElement = (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch={false}
                        onClick={onNavigate}
                        className={cn(
                          "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                          isCollapsed && "justify-center px-2",
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {!isCollapsed && (
                          <span className="truncate whitespace-nowrap">
                            {label}
                          </span>
                        )}
                      </Link>
                    );

                    if (isCollapsed) {
                      return (
                        <Tooltip key={item.href}>
                          <TooltipTrigger asChild>{linkElement}</TooltipTrigger>
                          <TooltipContent side="right">
                            {label}
                          </TooltipContent>
                        </Tooltip>
                      );
                    }

                    return linkElement;
                  })}
                </div>
              </div>
            ))}
          </nav>
        </ScrollArea>

        <Separator />
        <div
          className={cn(
            "flex flex-col gap-1.5 p-2",
            isCollapsed && "items-center"
          )}
        >
          <div
            className={cn(
              "flex items-center gap-1",
              isCollapsed ? "flex-col" : "flex-row"
            )}
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size={isCollapsed ? "icon" : "sm"}
                  className={cn(
                    "justify-start gap-2",
                    isCollapsed ? "w-9 justify-center" : "flex-1"
                  )}
                  aria-label={t.header.selectTheme}
                  title={t.header.selectTheme}
                >
                  <Sun className="h-4 w-4 shrink-0 dark:hidden" />
                  <Moon className="hidden h-4 w-4 shrink-0 dark:block" />
                  {!isCollapsed && (
                    <span className="truncate whitespace-nowrap">
                      {t.sidebar.theme}
                      {theme
                        ? `: ${
                            theme === "light"
                              ? t.header.light
                              : theme === "dark"
                                ? t.header.dark
                                : t.header.system
                          }`
                        : ""}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" side="top">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  <Sun className="mr-2 h-4 w-4" />
                  {t.header.light}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 h-4 w-4" />
                  {t.header.dark}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  <Monitor className="mr-2 h-4 w-4" />
                  {t.header.system}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              type="button"
              variant="outline"
              size={isCollapsed ? "icon" : "sm"}
              onClick={toggleLanguage}
              aria-label={t.header.selectLanguage}
              title={t.header.selectLanguage}
              className={cn(
                "shrink-0 gap-1.5",
                isCollapsed ? "h-9 w-9 justify-center px-0" : "px-2.5"
              )}
            >
              <Globe className="h-3.5 w-3.5 shrink-0" />
              {!isCollapsed && (
                <span className="text-xs font-medium whitespace-nowrap">
                  {language === "bn" ? "বাং" : "EN"}
                </span>
              )}
            </Button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size={isCollapsed ? "icon" : "sm"}
            disabled={isSigningOut}
            onClick={handleSignOut}
            aria-label={t.sidebar.logout}
            title={t.sidebar.logout}
            className={cn(
              "w-full justify-start gap-2.5 text-muted-foreground hover:text-foreground",
              isCollapsed && "w-9 justify-center"
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!isCollapsed && (
              <span className="whitespace-nowrap">
                {isSigningOut ? t.auth.signingOut : t.sidebar.logout}
              </span>
            )}
          </Button>
        </div>
      </div>
    </TooltipProvider>
  );
}

export function Sidebar({
  schoolName = "School Management System",
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onMobileOpenChange,
}: SidebarProps) {
  return (
    <>
      <aside
        className={cn(
          "hidden shrink-0 border-r border-sidebar-border bg-sidebar transition-[width] duration-200 md:block",
          collapsed ? "w-16" : "w-64"
        )}
      >
        <div className="sticky top-0 h-screen">
          <SidebarNavContent
            schoolName={schoolName}
            collapsed={collapsed}
            onToggleCollapse={onToggleCollapse}
          />
        </div>
      </aside>

      <Sheet open={mobileOpen} onOpenChange={onMobileOpenChange}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>{schoolName} Navigation</SheetTitle>
          </SheetHeader>
          <SidebarNavContent
            schoolName={schoolName}
            collapsed={false}
            isMobile
            onNavigate={() => onMobileOpenChange(false)}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}
