import type { Metadata } from "next";
import { Sofia_Sans, Sofia_Sans_Condensed } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Providers from "./providers";
import { Frame } from "./components/drawing/Frame";
import "./globals.css";
import FlareCursor from "./components/cursor";
import { Toaster } from 'sonner';
import { siteUrl, siteName, siteTitle, siteDescription, personJsonLd } from "./site";

const text = Sofia_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-text" });
const display = Sofia_Sans_Condensed({ subsets: ["latin"], weight: ["600", "800", "900"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s | ${siteName}` },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`light ${text.variable} ${display.variable}`}>
      <body className={`${text.className} min-h-screen`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <FlareCursor></FlareCursor>
        <Providers>
          <Frame>{children}</Frame>
          <Toaster theme="light" />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
