import { CookingPot, Loader2, SearchX } from "lucide-react";

/**
 * Wiederverwendbare UI-Zustände: Laden, Fehler, Leer.
 * Sorgen für ein konsistentes Erscheinungsbild über alle Seiten hinweg.
 */

/** Skeleton-Grid, das während des Ladens angezeigt wird. */
export function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl bg-white card-shadow"
        >
          <div className="aspect-[4/3] w-full animate-pulse bg-orange-100" />
          <div className="space-y-2 p-4">
            <div className="h-4 w-3/4 animate-pulse rounded bg-orange-100" />
            <div className="h-3 w-1/3 animate-pulse rounded bg-orange-50" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Einfacher Lade-Spinner mit Text (z. B. für Detailseite). */
export function LoadingSpinner({ text = "Wird geladen…" }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-brand-600">
      <Loader2 className="h-10 w-10 animate-spin" />
      <p className="font-medium text-slate-500">{text}</p>
    </div>
  );
}

/** Fehlerzustand mit Nachricht. */
export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white px-6 py-20 text-center card-shadow">
      <SearchX className="h-12 w-12 text-brand-400" />
      <p className="max-w-md text-slate-600">{message}</p>
    </div>
  );
}

/** Leerzustand (keine Ergebnisse). */
export function EmptyState({
  title,
  hint,
}: {
  title: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white px-6 py-20 text-center card-shadow">
      <CookingPot className="h-12 w-12 text-brand-300" />
      <p className="text-lg font-semibold text-slate-700">{title}</p>
      {hint && <p className="max-w-md text-sm text-slate-500">{hint}</p>}
    </div>
  );
}
