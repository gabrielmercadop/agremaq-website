import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/site-data";
import "./globals.css";

/* Tipografía: Archivo para titulares (fuerte, industrial) e Inter para texto. */
const heading = Archivo({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Trituración y agregados en Bolivia`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "trituración móvil Bolivia",
    "agregados Bolivia",
    "grava",
    "arena lavada",
    "base y subbase",
    "materiales para caminos",
    "planta de trituración",
    "materiales pétreos",
  ],
  openGraph: {
    type: "website",
    locale: "es_BO",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Trituración y agregados en Bolivia`,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${heading.variable} ${body.variable} font-body`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
