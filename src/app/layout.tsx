import type { Metadata } from "next";
import { Bebas_Neue, Manrope } from "next/font/google";
import "./globals.css";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { CookiePreferencesModal } from "@/components/consent/CookiePreferencesModal";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BUSINESS } from "@/data/business";

// next/font/google scarica e ospita localmente i font in fase di build:
// nessuna richiesta esterna ai server Google Fonts dal browser dell'utente.
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: `${BUSINESS.brandName} | Barberia a Ferrara`,
    template: `%s | ${BUSINESS.brandName}`,
  },
  description:
    "Barbieri A Mano Libera a Ferrara, in Via Caldirolo 6/A. Tagli uomo, cura della barba e rasatura tradizionale con attenzione ai dettagli.",
  keywords: [
    "Barbieri A Mano Libera",
    "barberia Ferrara",
    "barbiere Ferrara",
    "taglio uomo Ferrara",
    "cura barba Ferrara",
    "rasatura tradizionale Ferrara",
    "Via Caldirolo Ferrara",
  ],
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: BUSINESS.brandName,
    title: `${BUSINESS.brandName} | Barberia a Ferrara`,
    description:
      "Tagli uomo, cura della barba e rasatura tradizionale a Ferrara, in Via Caldirolo 6/A.",
    images: [
      {
        url: "/images/hero-barber.jpg",
        width: 1920,
        height: 1280,
        alt: "Barbieri A Mano Libera — Ferrara",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${bebasNeue.variable} ${manrope.variable}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ivory focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-charcoal"
        >
          Vai al contenuto principale
        </a>
        <ConsentProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <CookieBanner />
          <CookiePreferencesModal />
        </ConsentProvider>
      </body>
    </html>
  );
}
