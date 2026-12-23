import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CursorDot } from "@/components/ui/cursor-dot";
import "./globals.css";

// Full font files. The browser only fetches one if a page uses a letter that is
// missing from the inlined subsets in fonts.css.
const fraunces = localFont({
  src: "./fonts/fraunces-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--font-heading",
  adjustFontFallback: false,
});

const frauncesItalic = localFont({
  src: "./fonts/fraunces-latin-400-italic.woff2",
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
  variable: "--font-heading-italic",
  adjustFontFallback: false,
});

const inter = localFont({
  src: "./fonts/inter-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  preload: false,
  variable: "--font-body",
  adjustFontFallback: false,
});

const description =
  "An invented event-planning brand, designed and built by OrbitFlow to show what a fast, coded website feels like on a phone.";

export const metadata: Metadata = {
  title: {
    default: "Harbourline Events: concept site by OrbitFlow",
    template: "%s | Harbourline Events (concept)",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Harbourline Events (concept)",
    title: "Harbourline Events: concept site by OrbitFlow",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#14161A",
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
