import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { wedding } from "@/lib/wedding-data";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: `${wedding.groom} & ${wedding.bride} | Wedding Invitation`,
  description: `Together with their families, ${wedding.groom} & ${wedding.bride} request the pleasure of your presence at their wedding celebration — ${wedding.dateLabel}, ${wedding.venueName}, ${wedding.venueAddress}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${greatVibes.variable}`}
    >
      <body className="antialiased bg-ivory text-ink">{children}</body>
    </html>
  );
}
