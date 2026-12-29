
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./workspace-clean.css";

export const metadata: Metadata = {
  title: {
    default: "VANTAGE X | Super Administration Centre",
    template: "%s | VANTAGE X Administration",
  },
  description:
    "The central administration and business intelligence command centre of VANTAGE X GROUP LTD.",
  applicationName: "VANTAGE X Super Administration Centre",
  keywords: [
    "VANTAGE X GROUP LTD",
    "Super Administration",
    "Business Intelligence",
    "Corporate Management",
    "Investor Management",
    "Client Management",
    "AI Administration",
  ],
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#091725",
  colorScheme: "light",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
