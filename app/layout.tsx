/**
 * Root Layout
 *
 * Wraps the entire app with the MunicipalityProvider, Header, and Footer.
 * Uses Geist Sans + Geist Mono for clean, institutional typography.
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MunicipalityProvider } from "@/components/MunicipalityProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Housing Tracker — Track & Shape Canadian Housing Policy",
  description:
    "A Canadian civic platform empowering local residents to track municipal housing policy, candidates, donors, and community activism.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-offwhite text-charcoal">
        <MunicipalityProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </MunicipalityProvider>
      </body>
    </html>
  );
}
