import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

// Schriftart Inter via next/font laden (selbst-gehostet, performant)
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Rezeptfinder: Entdecke & speichere deine Lieblingsrezepte",
  description:
    "Moderner Rezeptfinder mit Suche nach Name, Zutat und Kategorie, Detailansichten und Favoriten, gebaut mit Next.js, TypeScript und Tailwind CSS.",
  keywords: ["Rezepte", "Kochen", "Next.js", "TheMealDB", "Favoriten", "Rezeptfinder"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={inter.variable}>
      <body className="font-sans text-slate-800 antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6">
          {children}
        </main>
      </body>
    </html>
  );
}
