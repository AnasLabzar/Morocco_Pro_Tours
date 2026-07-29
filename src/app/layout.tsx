import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { CookieBanner } from "@/components/CookieBanner";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Morocco Pro Tours | Executive VIP Transport & Excursions",
  description: "Book 100% licensed luxury airport transfers, private chauffeurs, and High Atlas/Sahara desert excursions across Morocco.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable}`}>
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
