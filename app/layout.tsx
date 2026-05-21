import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hartwell & Associates | Chicago Law Firm",
  description:
    "Hartwell & Associates — Precision. Integrity. Results. Chicago's premier law firm specializing in Corporate Law, Criminal Defense, Family Law, Real Estate, and Personal Injury.",
  keywords:
    "Chicago law firm, attorney, corporate law, criminal defense, family law, real estate law, personal injury",
  openGraph: {
    title: "Hartwell & Associates | Chicago Law Firm",
    description:
      "Precision. Integrity. Results. 20 years of tried and proven legal representation in Chicago.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
