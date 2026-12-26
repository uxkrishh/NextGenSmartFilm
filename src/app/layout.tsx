import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nextgensmartfilm.com"),
  title: { default: "NextGen Smart Film & LED", template: "%s | NextGen Smart Film & LED" },
  description: "Smart film, transparent LED displays, UTD projection film and digital billboard solutions for modern spaces.",
  keywords: ["Switchable smart film", "PDLC smart film", "Transparent LED display", "UTD projection film", "Digital billboard", "Smart film Nagpur"],
  openGraph: { type: "website", siteName: "NextGen Smart Film & LED", title: "NextGen Smart Film & LED", description: "Transforming Glass. Redefining Displays." },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#111827" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
        <CookieConsent />
      </body>
    </html>
  );
}
