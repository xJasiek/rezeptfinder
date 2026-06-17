"use client";

import { CATEGORIES } from "@/lib/categories";

interface CategoryFilterProps {
  /** Aktuell aktiver Kategorie-Wert (TheMealDB-Wert) oder null. */
  active: string | null;
  /** Wird mit dem gewählten Kategorie-Wert (oder null zum Zurücksetzen) aufgerufen. */
  onSelect: (value: string | null) => void;
}

/**
 * Horizontale, scrollbare Leiste mit Kategorie-Chips.
 * Ein Klick auf eine bereits aktive Kategorie hebt den Filter wieder auf.
 */
export default function CategoryFilter({ active, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {/* "Alle"-Chip zum Zurücksetzen */}
      <Chip
        label="Alle"
        emoji="🍽️"
        isActive={active === null}
        onClick={() => onSelect(null)}
      />
      {CATEGORIES.map((cat) => (
        <Chip
          key={cat.value}
          label={cat.label}
          emoji={cat.emoji}
          isActive={active === cat.value}
          onClick={() => onSelect(active === cat.value ? null : cat.value)}
        />
      ))}
    </div>
  );
}

function Chip({
  label,
  emoji,
  isActive,
  onClick,
}: {
  label: string;
  emoji: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        isActive
          ? "bg-brand-600 text-white shadow-md"
          : "bg-white text-slate-600 hover:bg-brand-50 hover:text-brand-700"
      }`}
    >
      <span>{emoji}</span>
      {label}
    </button>
  );
}
