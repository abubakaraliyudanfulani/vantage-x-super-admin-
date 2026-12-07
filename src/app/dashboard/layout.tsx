
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { verifySuperAdminAccess } from "@/lib/auth/super-admin";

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

  return <>{children}</>;
}
