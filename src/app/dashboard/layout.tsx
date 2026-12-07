
import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";
import DashboardNavigation from "@/components/dashboard-navigation";

export const dynamic = "force-dynamic";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const access = await verifySuperAdminAccess();

  if (!access.authorized) {
    redirect("/login");
  }

  return (
    <>
      <DashboardNavigation />
      {children}
    </>
  );
}
