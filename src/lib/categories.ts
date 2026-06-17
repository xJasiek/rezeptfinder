import type { Category } from "./types";

/**
 * Kuratierte Kategorie-Liste für den Filter.
 *
 * TheMealDB liefert Kategorien auf Englisch (z. B. "Breakfast", "Vegetarian").
 * Hier ordnen wir ihnen deutsche Labels und passende Emojis zu, damit die
 * Oberfläche durchgängig auf Deutsch und ansprechend bleibt.
 */
export const CATEGORIES: Category[] = [
  { label: "Frühstück", value: "Breakfast", emoji: "🍳" },
  { label: "Vegetarisch", value: "Vegetarian", emoji: "🥗" },
  { label: "Vegan", value: "Vegan", emoji: "🌱" },
  { label: "Hähnchen", value: "Chicken", emoji: "🍗" },
  { label: "Rind", value: "Beef", emoji: "🥩" },
  { label: "Schwein", value: "Pork", emoji: "🥓" },
  { label: "Meeresfrüchte", value: "Seafood", emoji: "🦐" },
  { label: "Pasta", value: "Pasta", emoji: "🍝" },
  { label: "Desserts", value: "Dessert", emoji: "🍰" },
  { label: "Vorspeisen", value: "Starter", emoji: "🥟" },
  { label: "Beilagen", value: "Side", emoji: "🍚" },
  { label: "Lamm", value: "Lamb", emoji: "🐑" },
];

/** Findet das deutsche Label zu einem TheMealDB-Kategorie-Wert. */
export function categoryLabel(value?: string): string | undefined {
  if (!value) return undefined;
  return CATEGORIES.find((c) => c.value === value)?.label ?? value;
}
