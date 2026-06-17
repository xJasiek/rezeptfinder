"use client";

import { FormEvent, useState } from "react";
import { Loader2, Search } from "lucide-react";

/** Womit gesucht wird: nach Rezeptname oder nach Hauptzutat. */
export type SearchMode = "name" | "ingredient";

interface SearchBarProps {
  /** Wird mit dem Suchbegriff und dem gewählten Modus aufgerufen. */
  onSearch: (term: string, mode: SearchMode) => void;
  loading?: boolean;
}

/**
 * Suchleiste mit Umschalter für die Suchart (Name / Zutat).
 * Komplett clientseitig und kontrolliert.
 */
export default function SearchBar({ onSearch, loading = false }: SearchBarProps) {
  const [term, setTerm] = useState("");
  const [mode, setMode] = useState<SearchMode>("name");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = term.trim();
    if (trimmed) onSearch(trimmed, mode);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        {/* Umschalter Name / Zutat */}
        <div className="flex rounded-xl bg-white p-1 card-shadow">
          {(["name", "ingredient"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`flex-1 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                mode === m
                  ? "bg-brand-500 text-white"
                  : "text-slate-500 hover:text-brand-600"
              }`}
            >
              {m === "name" ? "Nach Name" : "Nach Zutat"}
            </button>
          ))}
        </div>

        {/* Eingabefeld + Button */}
        <div className="relative flex flex-1 items-center">
          <Search className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400" />
          <input
            type="text"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder={
              mode === "name"
                ? "z. B. Pasta, Curry, Pancakes…"
                : "z. B. chicken, tomato, rice…"
            }
            className="w-full rounded-xl bg-white py-3 pl-12 pr-32 text-slate-800 card-shadow outline-none ring-brand-300 transition focus:ring-2"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Suchen</span>
          </button>
        </div>
      </div>
    </form>
  );
}
