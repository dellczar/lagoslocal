import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Lagos Local", template: "%s · Lagos Local" },
  description: "Find, follow and message Lagos businesses by neighbourhood.",
  manifest: "/manifest.json",
  appleWebApp: { title: "Lagos Local", statusBarStyle: "black-translucent" },
  icons: { apple: "/icons/icon-192.png" },
};

// CLAUDE.md Section 4.1: viewport-fit=cover + yellow theme colour
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F6C90E",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${inter.variable} ${bricolage.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
