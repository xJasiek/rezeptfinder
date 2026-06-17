import Link from "next/link";
import { ChefHat, Heart } from "lucide-react";

/**
 * Globale Navigationsleiste.
 * Verlinkt die Startseite (Suche) und die Favoritenseite.
 */
export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-orange-100 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white shadow-md transition-transform group-hover:scale-105">
            <ChefHat className="h-6 w-6" />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-800">
            Rezept<span className="text-brand-600">finder</span>
          </span>
        </Link>

        <Link
          href="/favoriten"
          className="flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-100"
        >
          <Heart className="h-4 w-4 fill-brand-500 text-brand-500" />
          <span className="hidden sm:inline">Favoriten</span>
        </Link>
      </nav>
    </header>
  );
}
