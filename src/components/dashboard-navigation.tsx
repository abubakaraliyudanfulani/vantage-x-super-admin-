
import Link from "next/link";
import { ArrowLeft, LayoutDashboard } from "lucide-react";

export default function DashboardNavigation() {
  return (
    <nav className="dashboard-navigation">
      <Link href="/dashboard" className="dashboard-navigation-back">
        <ArrowLeft size={17} />
        <span>Back to Executive Dashboard</span>
      </Link>

      <Link href="/dashboard" className="dashboard-navigation-home">
        <LayoutDashboard size={17} />
        <span>Executive Dashboard</span>
      </Link>
    </nav>
  );
}
