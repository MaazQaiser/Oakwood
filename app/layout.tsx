import type { ReactNode } from "react";
import { AppProviders } from "@/components/layout/AppProviders";
import { CursorHydrationGuard } from "@/components/layout/CursorHydrationGuard";
import { GuaranteeStrip } from "@/components/layout/GuaranteeStrip";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { CompareTray } from "@/components/compare/CompareTray";
import type { Metadata, Viewport } from "next";
import { Geist_Mono, Poppins } from "next/font/google";
import { loadCustomerFinanceSeed } from "@/features/eligibility/customer-finance-seed";
import { getSiteOrigin } from "@/lib/seo/site";
import "@/styles/globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: {
    default: "Oakwood Motor Company",
    template: "%s | Oakwood Motor Company",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const initialFinance = await loadCustomerFinanceSeed();
  return (
    <html
      lang="en-GB"
      className={`${poppins.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full w-full min-w-0 flex-col bg-page text-ink">
        <CursorHydrationGuard />
        <AppProviders initialFinance={initialFinance}>
          <SkipLink />
          <GuaranteeStrip />
          <SiteHeader />
          <main
            id="main-content"
            className="flex-1 pb-[calc(var(--oak-compare-offset,0px)+var(--oak-callbar-offset,0px))]"
          >
            {children}
          </main>
          <SiteFooter />
          <CompareTray variant="mobile" />
        </AppProviders>
      </body>
    </html>
  );
}
