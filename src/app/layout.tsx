import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { profile } from "@/data/profile";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — Growth, Revenue & Commercial Marketing`,
    template: `%s — ${profile.name}`,
  },
  description: profile.summary,
  keywords: [
    "Growth Marketing",
    "Revenue Marketing",
    "Commercial Marketing",
    "OTA Distribution",
    "CRM",
    "AI Marketing Operations",
    "Dubai",
    "Hospitality Marketing",
  ],
  authors: [{ name: profile.name, url: profile.linkedinUrl }],
  openGraph: {
    title: `${profile.name} — Growth, Revenue & Commercial Marketing`,
    description: profile.summary,
    type: "profile",
    locale: "en_AE",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="grain min-h-dvh bg-ink text-bone antialiased">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
