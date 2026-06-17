import { NextRequest, NextResponse } from "next/server";
import {
  filterByCategory,
  filterByIngredient,
  getRandomSelection,
  searchByName,
} from "@/lib/api";

/**
 * GET /api/search
 *
 * Vereinheitlichte Such-Route. Sie kapselt den TheMealDB-Zugriff serverseitig,
 * sodass der API-Schlüssel niemals im Browser landet.
 *
 * Unterstützte Query-Parameter (in dieser Priorität):
 *   ?q=<name>          : Suche nach Rezeptname
 *   ?ingredient=<zutat>: Filter nach Hauptzutat
 *   ?category=<kat>    : Filter nach Kategorie (TheMealDB-Wert, z. B. "Dessert")
 *   (keiner)           : zufällige Auswahl für die Startseite
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();
  const ingredient = searchParams.get("ingredient")?.trim();
  const category = searchParams.get("category")?.trim();

  try {
    let recipes;
    if (query) {
      recipes = await searchByName(query);
    } else if (ingredient) {
      recipes = await filterByIngredient(ingredient);
    } else if (category) {
      recipes = await filterByCategory(category);
    } else {
      recipes = await getRandomSelection();
    }

    return NextResponse.json({ recipes });
  } catch (err) {
    console.error("Fehler bei der Rezeptsuche:", err);
    return NextResponse.json(
      { error: "Rezepte konnten nicht geladen werden. Bitte später erneut versuchen." },
      { status: 502 },
    );
  }
}
