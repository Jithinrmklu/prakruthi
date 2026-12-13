import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { siteConfig } from "@/data/site-config";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteDescription =
  "Prakrithi Foods — heritage Kerala pickles, masalas, and spices, made the traditional way.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Prakrithi Foods",
  description: siteDescription,
  // og:image / twitter:image come from app/opengraph-image.jpg (file convention).
  openGraph: {
    siteName: "Prakrithi Foods",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex flex-1 flex-col pt-[72px]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
