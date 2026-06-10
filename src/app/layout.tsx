import type { Metadata } from "next";
import { Arimo, Outfit, Unna } from "next/font/google";
import "./globals.css";

const arimo = Arimo({
  variable: "--font-arimo",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const unna = Unna({
  variable: "--font-unna",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bel-Air Realty | Vancouver Real Estate Brokerage",
  description:
    "Bel-Air Realty guides you through each part of the process to get the best and fastest results on Metro Vancouver's real estate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-CA"
      className={`${arimo.variable} ${outfit.variable} ${unna.variable} h-full`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
