import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { BottomNav } from "./components/BottomNav";
import { CookieBanner } from "./components/CookieBanner";
import { AnnoncesProvider } from "./context/AnnoncesContext";
import { DeposerModal } from "./components/DeposerModal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "annonces-medoc.fr - Petites annonces gratuites",
  description: "Plateforme de petites annonces gratuites ultra-locales dédiée au Médoc proche pour acheter et vendre près de chez vous.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} font-sans antialiased bg-[#F6F6F6] text-[#2B2B2B] min-h-screen flex flex-col`}>
        <AnnoncesProvider>
          <Header />
          <DeposerModal />
          <main className="flex-grow pb-20 md:pb-0">
            {children}
          </main>
          <div className="hidden md:block"><Footer /></div>
          <BottomNav />
          <CookieBanner />
        </AnnoncesProvider>
      </body>
    </html>
  );
}
