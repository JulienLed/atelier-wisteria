import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import WisteriaVine from "@/components/WisteriaVine";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Atelier Wisteria — Tatouage Fine Line à Wavre",
  description:
    "Atelier Wisteria, studio de tatouage fine line sur mesure à Wavre, Belgique. Un univers délicat, floral et singulier.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cormorantGaramond.variable} ${dmSans.variable}`}>
      <body style={{ fontFamily: "var(--font-body), sans-serif" }}>
        <WisteriaVine />
        {children}
      </body>
    </html>
  );
}
