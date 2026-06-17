"use client";

import { useCallback, useEffect, useState } from "react";
import type { RecipePreview } from "./types";

/**
 * Custom Hook zur Verwaltung der Favoriten im Local Storage.
 *
 * - Persistiert die Favoriten geräteübergreifend im Browser (kein Backend nötig).
 * - Synchronisiert sich über das "storage"-Event zwischen mehreren Tabs.
 * - Stellt komfortable Helfer zum Umschalten und Prüfen bereit.
 */

const STORAGE_KEY = "rezeptfinder:favoriten";

/** Liest die Favoriten sicher aus dem Local Storage (SSR-fest). */
function readFavorites(): RecipePreview[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RecipePreview[]) : [];
  } catch {
    return [];
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<RecipePreview[]>([]);
  // Verhindert Hydration-Probleme: erst nach dem Mount echten Zustand zeigen.
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setFavorites(readFavorites());
    setHydrated(true);

    // Änderungen aus anderen Tabs übernehmen.
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setFavorites(readFavorites());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  /** Schreibt den neuen Zustand in State und Local Storage. */
  const persist = useCallback((next: RecipePreview[]) => {
    setFavorites(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Speicher voll oder gesperrt, wir ignorieren den Fehler bewusst.
    }
  }, []);

  /** Prüft, ob ein Rezept bereits favorisiert ist. */
  const isFavorite = useCallback(
    (id: string) => favorites.some((f) => f.id === id),
    [favorites],
  );

  /** Fügt ein Rezept hinzu oder entfernt es (Toggle). */
  const toggleFavorite = useCallback(
    (recipe: RecipePreview) => {
      const exists = favorites.some((f) => f.id === recipe.id);
      const next = exists
        ? favorites.filter((f) => f.id !== recipe.id)
        : [...favorites, recipe];
      persist(next);
    },
    [favorites, persist],
  );

  return { favorites, isFavorite, toggleFavorite, hydrated };
}
