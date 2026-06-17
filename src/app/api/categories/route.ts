import { NextResponse } from "next/server";
import { CATEGORIES } from "@/lib/categories";

/**
 * GET /api/categories
 *
 * Gibt die kuratierte, deutsch beschriftete Kategorie-Liste zurück.
 * (Statisch in categories.ts gepflegt, die TheMealDB-Werte werden hier
 * nur zentral bereitgestellt.)
 */
export async function GET() {
  return NextResponse.json({ categories: CATEGORIES });
}
