import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { sq } from "@/messages/sq";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  axes: ["opsz", "wdth"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
});

const instrument = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: { default: sq.site.name, template: `%s | ${sq.site.name}` },
  description: sq.site.description,
};

export const viewport: Viewport = { themeColor: "#FFCC00" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq" className={`${bricolage.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
