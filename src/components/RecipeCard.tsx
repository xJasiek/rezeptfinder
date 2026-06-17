import Image from "next/image";
import Link from "next/link";
import { Tag } from "lucide-react";
import type { RecipePreview } from "@/lib/types";
import { categoryLabel } from "@/lib/categories";
import FavoriteButton from "./FavoriteButton";

/**
 * Rezept-Vorschaukarte mit Bild, Titel, Kategorie-Badge und Favoriten-Herz.
 * Die gesamte Karte verlinkt auf die Detailseite.
 */
export default function RecipeCard({ recipe }: { recipe: RecipePreview }) {
  return (
    <Link
      href={`/rezept/${recipe.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white card-shadow transition-transform duration-200 hover:-translate-y-1"
    >
      {/* Bild mit Favoriten-Button oben rechts */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={recipe.thumbnail}
          alt={recipe.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute right-3 top-3">
          <FavoriteButton recipe={recipe} />
        </div>
      </div>

      {/* Textbereich */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 font-bold leading-snug text-slate-800">
          {recipe.name}
        </h3>
        {(recipe.category || recipe.area) && (
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
            {recipe.category && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                <Tag className="h-3 w-3" />
                {categoryLabel(recipe.category)}
              </span>
            )}
            {recipe.area && (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                {recipe.area}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
