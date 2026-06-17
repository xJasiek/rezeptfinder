"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/useFavorites";
import type { RecipePreview } from "@/lib/types";

interface FavoriteButtonProps {
  recipe: RecipePreview;
  /** "icon" = kleiner runder Button (Karten), "full" = Button mit Text (Detailseite). */
  variant?: "icon" | "full";
}

/**
 * Herz-Button zum Markieren/Entfernen eines Favoriten.
 * Greift auf den useFavorites-Hook (Local Storage) zu.
 */
export default function FavoriteButton({
  recipe,
  variant = "icon",
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, hydrated } = useFavorites();
  const active = hydrated && isFavorite(recipe.id);

  function handleClick(e: React.MouseEvent) {
    // Verhindert, dass ein Klick die darunterliegende Karten-Verlinkung auslöst.
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(recipe);
  }

  if (variant === "full") {
    return (
      <button
        onClick={handleClick}
        aria-pressed={active}
        className={`flex items-center gap-2 rounded-xl px-5 py-3 font-semibold transition-colors ${
          active
            ? "bg-brand-600 text-white hover:bg-brand-700"
            : "bg-white text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50"
        }`}
      >
        <Heart className={`h-5 w-5 ${active ? "fill-white" : "fill-transparent"}`} />
        {active ? "Als Favorit gespeichert" : "Zu Favoriten hinzufügen"}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      aria-label={active ? "Favorit entfernen" : "Zu Favoriten hinzufügen"}
      aria-pressed={active}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur transition-transform hover:scale-110"
    >
      <Heart
        className={`h-5 w-5 transition-colors ${
          active ? "fill-brand-500 text-brand-500" : "text-slate-400"
        }`}
      />
    </button>
  );
}
