import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { CursorDot } from "@/components/ui/cursor-dot";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-heading",
});

// Italic is only used for accents, so it loads after the critical fonts.
const frauncesItalic = Fraunces({
  subsets: ["latin"],
  weight: ["400"],
  style: "italic",
  display: "swap",
  preload: false,
  variable: "--font-heading-italic",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Harbourline — Intimate Event Planning & Production",
  description:
    "Warm, candid weddings, corporate gatherings, galas, and milestone dinners planned across the coast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${frauncesItalic.variable} ${inter.variable}`}>
      <body className="bg-paper text-ink font-body antialiased">
        {children}
        <CursorDot />
      </body>
    </html>
  );
}
