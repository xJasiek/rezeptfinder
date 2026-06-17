import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Clock,
  Gauge,
  ListChecks,
  MapPin,
  Tag,
  Youtube,
} from "lucide-react";
import { lookupById } from "@/lib/api";
import { categoryLabel } from "@/lib/categories";
import FavoriteButton from "@/components/FavoriteButton";
import type { Difficulty } from "@/lib/types";

/**
 * Rezept-Detailseite (Server Component).
 *
 * Lädt das vollständige Rezept serverseitig direkt über die API-Bibliothek,
 * das ist gut für SEO und schnelle Erstdarstellung. Interaktive Teile
 * (Favoriten-Button) sind als Client-Komponente eingebettet.
 */

interface PageProps {
  params: { id: string };
}

// Dynamische Metadaten pro Rezept (Titel & Beschreibung) für besseres SEO.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const recipe = await lookupById(params.id);
  if (!recipe) return { title: "Rezept nicht gefunden | Rezeptfinder" };
  return {
    title: `${recipe.name} | Rezeptfinder`,
    description: `Zutaten, Anleitung und Zubereitungszeit für ${recipe.name}.`,
  };
}

/** Farbgebung des Schwierigkeits-Badges. */
function difficultyColor(d: Difficulty): string {
  if (d === "Einfach") return "bg-green-100 text-green-700";
  if (d === "Mittel") return "bg-amber-100 text-amber-700";
  return "bg-red-100 text-red-700";
}

export default async function RecipeDetailPage({ params }: PageProps) {
  const recipe = await lookupById(params.id);
  if (!recipe) notFound();

  return (
    <article className="space-y-8">
      {/* Zurück-Link */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Zurück zur Suche
      </Link>

      {/* Kopfbereich: Bild + Infos */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl card-shadow">
          <Image
            src={recipe.thumbnail}
            alt={recipe.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-extrabold leading-tight text-slate-800">
            {recipe.name}
          </h1>

          {/* Badges: Kategorie, Region */}
          <div className="flex flex-wrap gap-2">
            {recipe.category && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
                <Tag className="h-3.5 w-3.5" />
                {categoryLabel(recipe.category)}
              </span>
            )}
            {recipe.area && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                <MapPin className="h-3.5 w-3.5" />
                {recipe.area}
              </span>
            )}
          </div>

          {/* Metadaten-Kacheln */}
          <div className="grid grid-cols-3 gap-3">
            <MetaTile
              icon={<Clock className="h-5 w-5" />}
              label="Zeit"
              value={`${recipe.cookingTime} Min`}
            />
            <MetaTile
              icon={<Gauge className="h-5 w-5" />}
              label="Schwierigkeit"
              value={recipe.difficulty}
              badgeClass={difficultyColor(recipe.difficulty)}
            />
            <MetaTile
              icon={<ListChecks className="h-5 w-5" />}
              label="Zutaten"
              value={`${recipe.ingredients.length}`}
            />
          </div>

          {/* Aktionen */}
          <div className="mt-2 flex flex-wrap gap-3">
            <FavoriteButton recipe={recipe} variant="full" />
            {recipe.youtubeUrl && (
              <a
                href={recipe.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-red-50 px-5 py-3 font-semibold text-red-600 transition-colors hover:bg-red-100"
              >
                <Youtube className="h-5 w-5" />
                Video ansehen
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Inhalt: Zutaten + Anleitung */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Zutatenliste */}
        <div className="lg:col-span-1">
          <div className="rounded-2xl bg-white p-6 card-shadow">
            <h2 className="mb-4 text-lg font-bold text-slate-800">Zutaten</h2>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2 text-sm last:border-0"
                >
                  <span className="font-medium text-slate-700">{ing.name}</span>
                  <span className="shrink-0 text-slate-500">{ing.measure}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Schritt-für-Schritt-Anleitung */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl bg-white p-6 card-shadow">
            <h2 className="mb-4 text-lg font-bold text-slate-800">Zubereitung</h2>
            <ol className="space-y-4">
              {recipe.instructions.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 leading-relaxed text-slate-700">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Quelle */}
      {recipe.sourceUrl && (
        <p className="text-sm text-slate-500">
          Originalrezept:{" "}
          <a
            href={recipe.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-700 underline"
          >
            zur Quelle
          </a>
        </p>
      )}
    </article>
  );
}

/** Kleine Info-Kachel im Kopfbereich. */
function MetaTile({
  icon,
  label,
  value,
  badgeClass,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  badgeClass?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl bg-white p-3 text-center card-shadow">
      <span className="text-brand-500">{icon}</span>
      <span className="text-xs text-slate-400">{label}</span>
      <span
        className={`rounded-full px-2 py-0.5 text-sm font-bold text-slate-700 ${
          badgeClass ?? ""
        }`}
      >
        {value}
      </span>
    </div>
  );
}
