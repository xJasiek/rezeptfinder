/**
 * Zentrale TypeScript-Typen für den Rezeptfinder.
 * Sie sorgen für durchgängige Typsicherheit zwischen API-Routen,
 * Hilfsfunktionen und React-Komponenten.
 */

/** Eine einzelne Zutat mit zugehöriger Mengenangabe. */
export interface Ingredient {
  name: string;
  measure: string;
}

/**
 * Kompakte Rezept-Darstellung für Übersichten (Suchergebnisse, Favoriten).
 * Enthält nur die für Karten benötigten Felder.
 */
export interface RecipePreview {
  id: string;
  name: string;
  thumbnail: string;
  category?: string;
  area?: string;
}

/**
 * Vollständiges Rezept inkl. abgeleiteter Metadaten
 * (Zubereitungszeit & Schwierigkeitsgrad werden berechnet,
 * da TheMealDB diese Felder nicht direkt liefert).
 */
export interface RecipeDetail extends RecipePreview {
  instructions: string[];
  ingredients: Ingredient[];
  tags: string[];
  youtubeUrl?: string;
  sourceUrl?: string;
  /** Geschätzte Zubereitungszeit in Minuten. */
  cookingTime: number;
  /** Abgeleiteter Schwierigkeitsgrad. */
  difficulty: Difficulty;
}

export type Difficulty = "Einfach" | "Mittel" | "Schwer";

/** Eine auswählbare Kategorie im UI mit deutschem Label. */
export interface Category {
  /** Deutsches Anzeige-Label, z. B. "Frühstück". */
  label: string;
  /** Original-Kategorie-Wert bei TheMealDB, z. B. "Breakfast". */
  value: string;
  /** Emoji-Icon zur Auflockerung der UI. */
  emoji: string;
}

/** Einheitliches Fehlerformat der API-Routen. */
export interface ApiError {
  error: string;
}
