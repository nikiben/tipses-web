import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ThemeProvider } from "@/components/site/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { getNavigation, getOrganization, getProgramCatalog } from "@/lib/content";
import { fontVariables } from "@/lib/fonts";
import { siteName, siteUrl } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: `%s · ${siteName}`,
    default: `TIPSES Upskilling Inc. · ${siteName}`,
  },
  description:
    "TIPSES Upskilling Inc. is a Toronto-based company delivering upskilling and reskilling, AI literacy, digital skills, leadership and labour-relations training for organizations and countries in the developing world.",
  applicationName: "TIPSES Upskilling Inc.",
  openGraph: {
    type: "website",
    siteName: "TIPSES Upskilling Inc.",
    locale: "en_CA",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [nav, organization, catalog] = await Promise.all([
    getNavigation(),
    getOrganization(),
    getProgramCatalog(),
  ]);

  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <a
            href="#main"
            className="absolute top-0 -left-[9999px] z-[100] bg-ink px-4 py-3 text-paper focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <SiteHeader
            nav={nav.headerNav}
            logo={nav.logo}
            categories={catalog.categories}
            programs={catalog.programs}
          />
          <main id="main">{children}</main>
          <SiteFooter content={nav.footer} organization={organization} logo={nav.logo} />
          <Toaster position="bottom-right" />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
