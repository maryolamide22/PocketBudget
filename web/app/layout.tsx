import type { Metadata } from "next";
import CookieConsent from "./CookieConsent";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "PocketBudget | Expense Tracking App",
  description:
    "PocketBudget helps users track daily expenses, monthly totals, and wallet funding across web and mobile.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <CookieConsent />
      </body>
    </html>
  );
}
