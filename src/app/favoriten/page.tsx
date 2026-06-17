"use client";

import Link from "next/link";
import { Heart, Search } from "lucide-react";
import { useFavorites } from "@/lib/useFavorites";
import RecipeCard from "@/components/RecipeCard";
import { LoadingGrid } from "@/components/MessageState";

/**
 * Favoritenseite: zeigt alle im Local Storage gespeicherten Rezepte.
 * Vollständig clientseitig, da die Daten ausschließlich lokal liegen.
 */
export default function FavoritesPage() {
  const { favorites, hydrated } = useFavorites();

  // Bis zur Hydration ein Skeleton zeigen (verhindert Flackern/Mismatch).
  if (!hydrated) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-extrabold text-slate-800">Deine Favoriten</h1>
        <LoadingGrid />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50">
          <Heart className="h-6 w-6 fill-brand-500 text-brand-500" />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Deine Favoriten</h1>
          <p className="text-sm text-slate-500">
            {favorites.length === 0
              ? "Noch keine gespeicherten Rezepte."
              : `${favorites.length} gespeicherte${favorites.length === 1 ? "s" : ""} Rezept${favorites.length === 1 ? "" : "e"}.`}
          </p>
        </div>
      </div>

      {favorites.length === 0 ? (
        // Leerzustand mit Aufruf zur Suche.
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-white px-6 py-20 text-center card-shadow">
          <Heart className="h-12 w-12 text-brand-300" />
          <p className="text-lg font-semibold text-slate-700">
            Hier ist es noch leer
          </p>
          <p className="max-w-md text-sm text-slate-500">
            Markiere Rezepte mit dem Herz-Symbol, um sie hier wiederzufinden.
            Deine Favoriten werden lokal in deinem Browser gespeichert.
          </p>
          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <Search className="h-4 w-4" />
            Rezepte entdecken
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {favorites.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
