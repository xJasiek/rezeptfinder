import { NextRequest, NextResponse } from "next/server";
import { lookupById } from "@/lib/api";

/**
 * GET /api/recipe/[id]
 *
 * Liefert das vollständige Rezept (Zutaten, Anleitung, abgeleitete Metadaten)
 * zu einer TheMealDB-ID. Dient als serverseitiger Proxy.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const recipe = await lookupById(params.id);
    if (!recipe) {
      return NextResponse.json(
        { error: "Rezept nicht gefunden." },
        { status: 404 },
      );
    }
    return NextResponse.json({ recipe });
  } catch (err) {
    console.error("Fehler beim Laden des Rezepts:", err);
    return NextResponse.json(
      { error: "Rezept konnte nicht geladen werden." },
      { status: 502 },
    );
  }
}
