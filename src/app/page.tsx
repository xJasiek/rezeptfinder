"use client";

import { useCallback, useEffect, useState } from "react";
import SearchBar, { SearchMode } from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import RecipeCard from "@/components/RecipeCard";
import {
  EmptyState,
  ErrorState,
  LoadingGrid,
} from "@/components/MessageState";
import type { RecipePreview } from "@/lib/types";

/**
 * Startseite: kombiniert Suche (Name/Zutat), Kategoriefilter und Ergebnis-Grid.
 *
 * Das gesamte State-Management läuft hier zentral:
 *  - recipes: aktuelle Ergebnisliste
 *  - loading / error: UI-Zustände
 *  - activeCategory: aktiver Kategoriefilter
 *  - lastSearch: zuletzt durchgeführte Namens-/Zutatensuche (für Überschrift)
 */
export default function HomePage() {
  const [recipes, setRecipes] = useState<RecipePreview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [heading, setHeading] = useState("Beliebte Rezepte für dich");

  /** Generischer Lader: baut die Query-URL und aktualisiert den State. */
  const load = useCallback(async (query: string, newHeading: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/search${query}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unbekannter Fehler");
      setRecipes(data.recipes ?? []);
      setHeading(newHeading);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Rezepte konnten nicht geladen werden.",
      );
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Beim ersten Laden eine zufällige Auswahl anzeigen.
  useEffect(() => {
    load("", "Beliebte Rezepte für dich");
  }, [load]);

  /** Suche nach Name oder Zutat, setzt den Kategoriefilter zurück. */
  const handleSearch = useCallback(
    (term: string, mode: SearchMode) => {
      setActiveCategory(null);
      const param = mode === "name" ? "q" : "ingredient";
      load(
        `?${param}=${encodeURIComponent(term)}`,
        `Ergebnisse für „${term}“`,
      );
    },
    [load],
  );

  /** Kategorie-Auswahl (oder Zurücksetzen). */
  const handleCategory = useCallback(
    (value: string | null) => {
      setActiveCategory(value);
      if (value === null) {
        load("", "Beliebte Rezepte für dich");
      } else {
        load(`?category=${encodeURIComponent(value)}`, "Gefilterte Rezepte");
      }
    },
    [load],
  );

  return (
    <div className="space-y-8">
      {/* Hero-Bereich */}
      <section className="rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 px-6 py-10 text-white card-shadow sm:px-10">
        <h1 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
          Finde dein nächstes Lieblingsgericht 🍲
        </h1>
        <p className="mt-2 max-w-xl text-brand-50">
          Durchsuche tausende Rezepte nach Namen, Zutaten oder Kategorien,
          und speichere deine Favoriten mit einem Klick.
        </p>
        <div className="mt-6">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>
      </section>

      {/* Kategoriefilter */}
      <section>
        <CategoryFilter active={activeCategory} onSelect={handleCategory} />
      </section>

      {/* Ergebnis-Bereich */}
      <section className="space-y-5">
        <h2 className="text-xl font-bold text-slate-800">{heading}</h2>

        {loading ? (
          <LoadingGrid />
        ) : error ? (
          <ErrorState message={error} />
        ) : recipes.length === 0 ? (
          <EmptyState
            title="Keine Rezepte gefunden"
            hint="Versuche einen anderen Suchbegriff oder wähle eine andere Kategorie."
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
