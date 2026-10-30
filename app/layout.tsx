import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import Providers from "./providers";
import { NavbarSection } from "./components/ui/Navbar";
import { display, body } from "./fonts";
import "./globals.css";
import FlareCursor from "./components/cursor";
import { GoogleAnalytics } from '@next/third-parties/google'

export const metadata: Metadata = {
  title: "Ramya Shah | Software Engineer",
  description: "Ramya Shah — Software Engineer focused on backend, full-stack, distributed systems, and AI-enabled infrastructure.",
};

import { Toaster } from 'sonner';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`light ${display.variable} ${body.variable}`} style={{ backgroundColor: "#F4F6F8", colorScheme: "light" }}>
      <body
        className={`${body.className} bg-[#F4F6F8] text-[#1A2133] min-h-screen selection:bg-[#2D4FD6] selection:text-white`}
        style={{ backgroundColor: "#F4F6F8", color: "#1A2133", colorScheme: "light" }}
      >
        <FlareCursor></FlareCursor>
        <div className="text-[#1A2133] bg-[#F4F6F8] min-h-screen">
          <NavbarSection />
          <Providers>
            {children}
            <Toaster theme="light" />
          </Providers>
          <Analytics />
        </div>
      </body>
    </html>
  );
}
