import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollAnimationProvider from "@/components/ScrollAnimationProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CheckMyDomain | AI Business Name Generator & Domain Checker",
  description:
    "Generate unique business names powered by AI and instantly check domain availability. Find the perfect name for your brand.",
  keywords: [
    "business name generator",
    "domain checker",
    "AI naming",
    "brand name",
    "startup name",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans flex flex-col min-h-screen">
        <AuthProvider>
          <ScrollAnimationProvider>
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </ScrollAnimationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}