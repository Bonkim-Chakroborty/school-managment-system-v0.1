import * as React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout schoolName="Demo High School">{children}</DashboardLayout>
  );
}
