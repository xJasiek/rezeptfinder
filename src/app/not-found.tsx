import Link from "next/link";
import { Home, UtensilsCrossed } from "lucide-react";

/** Globale 404-Seite (z. B. bei nicht gefundenem Rezept). */
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-white px-6 py-24 text-center card-shadow">
      <UtensilsCrossed className="h-14 w-14 text-brand-400" />
      <h1 className="text-2xl font-extrabold text-slate-800">
        Hier gibt&apos;s leider nichts zu kochen
      </h1>
      <p className="max-w-md text-slate-500">
        Die gesuchte Seite oder das Rezept existiert nicht (mehr).
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
      >
        <Home className="h-4 w-4" />
        Zur Startseite
      </Link>
    </div>
  );
}
