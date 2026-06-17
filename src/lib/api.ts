import type {
  Difficulty,
  Ingredient,
  RecipeDetail,
  RecipePreview,
} from "./types";

/**
 * Anbindung an die kostenlose TheMealDB-API.
 *
 * Diese Datei läuft ausschließlich serverseitig (in den API-Routen) und
 * kapselt sämtliche Fetch-Aufrufe sowie die Umwandlung der rohen API-Daten
 * in unsere sauberen, typisierten Strukturen.
 */

// Der API-Schlüssel kommt aus der Umgebung; "1" ist der offizielle Testschlüssel.
const API_KEY = process.env.MEALDB_API_KEY || "1";
const BASE_URL = `https://www.themealdb.com/api/json/v1/${API_KEY}`;

// Antworten 1 Stunde cachen, Rezeptdaten ändern sich praktisch nie.
const FETCH_OPTIONS: RequestInit = { next: { revalidate: 3600 } };

/** Rohe Meal-Struktur, wie sie TheMealDB liefert (dynamische Zutatenfelder). */
interface RawMeal {
  idMeal: string;
  strMeal: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
  strMealThumb: string;
  strTags?: string | null;
  strYoutube?: string | null;
  strSource?: string | null;
  [key: string]: string | null | undefined;
}

interface MealsResponse {
  meals: RawMeal[] | null;
}

/* -------------------------------------------------------------------------- */
/*  Hilfsfunktionen zur Datenaufbereitung                                     */
/* -------------------------------------------------------------------------- */

/**
 * Extrahiert die bis zu 20 Zutat/Menge-Paare aus einem rohen Meal-Objekt.
 * Leere Felder werden übersprungen.
 */
function extractIngredients(meal: RawMeal): Ingredient[] {
  const ingredients: Ingredient[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.toString().trim();
    const measure = meal[`strMeasure${i}`]?.toString().trim();
    if (name) {
      ingredients.push({ name, measure: measure || "nach Bedarf" });
    }
  }
  return ingredients;
}

/**
 * Zerlegt den Anleitungstext in einzelne, saubere Schritte.
 * TheMealDB liefert die Anleitung als langen Fließtext mit Zeilenumbrüchen.
 */
function parseInstructions(text?: string): string[] {
  if (!text) return [];
  return text
    .split(/\r?\n+/)
    .map((step) => step.replace(/^\s*(STEP\s*\d+[:.]?|\d+[).])\s*/i, "").trim())
    .filter((step) => step.length > 0);
}

/**
 * Schätzt den Schwierigkeitsgrad heuristisch ab.
 * TheMealDB liefert kein Schwierigkeitsfeld, daher leiten wir ihn aus der
 * Anzahl der Zutaten und Zubereitungsschritte ab, ein schönes Beispiel für
 * abgeleitete Metadaten.
 */
function estimateDifficulty(ingredientCount: number, stepCount: number): Difficulty {
  const score = ingredientCount + stepCount;
  if (score <= 12) return "Einfach";
  if (score <= 20) return "Mittel";
  return "Schwer";
}

/**
 * Schätzt die Zubereitungszeit (in Minuten) anhand der Komplexität ab.
 * Grundzeit + Aufschlag je Zutat und je Schritt, gerundet auf 5 Minuten.
 */
function estimateCookingTime(ingredientCount: number, stepCount: number): number {
  const raw = 10 + ingredientCount * 2 + stepCount * 4;
  return Math.min(180, Math.round(raw / 5) * 5);
}

/** Wandelt ein rohes Meal in die kompakte Vorschau-Darstellung um. */
function toPreview(meal: RawMeal): RecipePreview {
  return {
    id: meal.idMeal,
    name: meal.strMeal,
    thumbnail: meal.strMealThumb,
    category: meal.strCategory || undefined,
    area: meal.strArea || undefined,
  };
}

/** Wandelt ein rohes Meal in das vollständige Detail-Rezept um. */
function toDetail(meal: RawMeal): RecipeDetail {
  const ingredients = extractIngredients(meal);
  const instructions = parseInstructions(meal.strInstructions);
  return {
    ...toPreview(meal),
    instructions,
    ingredients,
    tags: meal.strTags ? meal.strTags.split(",").map((t) => t.trim()) : [],
    youtubeUrl: meal.strYoutube || undefined,
    sourceUrl: meal.strSource || undefined,
    cookingTime: estimateCookingTime(ingredients.length, instructions.length),
    difficulty: estimateDifficulty(ingredients.length, instructions.length),
  };
}

/* -------------------------------------------------------------------------- */
/*  Öffentliche API-Funktionen                                                */
/* -------------------------------------------------------------------------- */

/** Sucht Rezepte nach Name. */
export async function searchByName(query: string): Promise<RecipePreview[]> {
  const res = await fetch(
    `${BASE_URL}/search.php?s=${encodeURIComponent(query)}`,
    FETCH_OPTIONS,
  );
  if (!res.ok) throw new Error("TheMealDB nicht erreichbar");
  const data: MealsResponse = await res.json();
  return (data.meals ?? []).map(toPreview);
}

/** Filtert Rezepte nach einer Kategorie (z. B. "Dessert"). */
export async function filterByCategory(category: string): Promise<RecipePreview[]> {
  const res = await fetch(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
    FETCH_OPTIONS,
  );
  if (!res.ok) throw new Error("TheMealDB nicht erreichbar");
  const data: MealsResponse = await res.json();
  // filter.php liefert nur id, name, thumbnail, Kategorie ergänzen wir selbst.
  return (data.meals ?? []).map((m) => ({ ...toPreview(m), category }));
}

/** Filtert Rezepte nach einer Hauptzutat (z. B. "chicken"). */
export async function filterByIngredient(ingredient: string): Promise<RecipePreview[]> {
  const res = await fetch(
    `${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`,
    FETCH_OPTIONS,
  );
  if (!res.ok) throw new Error("TheMealDB nicht erreichbar");
  const data: MealsResponse = await res.json();
  return (data.meals ?? []).map(toPreview);
}

/** Lädt das vollständige Rezept anhand seiner ID. */
export async function lookupById(id: string): Promise<RecipeDetail | null> {
  const res = await fetch(
    `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`,
    FETCH_OPTIONS,
  );
  if (!res.ok) throw new Error("TheMealDB nicht erreichbar");
  const data: MealsResponse = await res.json();
  const meal = data.meals?.[0];
  return meal ? toDetail(meal) : null;
}

/** Lädt einige zufällige Rezepte für die Startseite (ohne aktive Suche). */
export async function getRandomSelection(count = 8): Promise<RecipePreview[]> {
  // Mehrere parallele Aufrufe an random.php, anschließend Duplikate entfernen.
  const requests = Array.from({ length: count }, () =>
    fetch(`${BASE_URL}/random.php`, { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<MealsResponse>) : { meals: null }))
      .catch(() => ({ meals: null }) as MealsResponse),
  );
  const results = await Promise.all(requests);
  const unique = new Map<string, RecipePreview>();
  for (const r of results) {
    const meal = r.meals?.[0];
    if (meal) unique.set(meal.idMeal, toPreview(meal));
  }
  return Array.from(unique.values());
}
