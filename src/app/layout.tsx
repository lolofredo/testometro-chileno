import { Analytics } from "@vercel/analytics/next";
import { Rubik } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { ReviewModeBanner } from "@/components/analytics/ReviewModeBanner";
import { CookieBanner } from "@/components/consent/CookieBanner";
import { VisitOriginTracker } from "@/components/analytics/VisitOriginTracker";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HideInGame } from "@/components/layout/HideInGame";
import {
  defaultMetadata,
  organizationJsonLd,
  websiteJsonLd
} from "@/lib/seo";

export const metadata = defaultMetadata;

// Rubik (variable, 300 a 900) para titulares y texto, elegida por Juan el
// 2026-12-10: los titulares van en 900 y en mayúsculas (clase `display`).
// Next la descarga al compilar y la sirve desde el sitio, sin pedir nada a
// Google. Las imágenes para compartir siguen con Archivo Black
// (src/lib/share/fonts), que se ve parecida en esos tamaños.
const siteFont = Rubik({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display"
});

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={siteFont.variable} data-scroll-behavior="smooth" lang="es">
      <body className="min-h-screen font-sans antialiased">
        <ReviewModeBanner />
        <div className="flex min-h-screen flex-col">
          <HideInGame>
            <Header />
          </HideInGame>
          <main className="flex-1">{children}</main>
          <HideInGame>
            <Footer />
          </HideInGame>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [organizationJsonLd, websiteJsonLd]
            })
          }}
        />
        <Analytics />
        <VisitOriginTracker />
        <GoogleAnalytics />
        <CookieBanner />
      </body>
    </html>
  );
}
