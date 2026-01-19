import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "A2E Digital Private Limited - Digital Solutions for Business",
  description: "Creating digital solutions to solve business problems. Discover ExpiryEdge and PricingForge - innovative products designed to streamline your operations.",
  keywords: "digital solutions, business software, ExpiryEdge, PricingForge, expiration tracking, pricing optimization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
