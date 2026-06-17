# 🍲 Rezeptfinder

Ein Rezeptfinder, den ich mit Next.js 14, TypeScript und Tailwind CSS gebaut habe. Man sucht Rezepte nach Namen, Zutaten oder Kategorien, schaut sich die komplette Anleitung an und speichert seine Lieblingsgerichte als Favoriten. Alles direkt im Browser, ganz ohne Account.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss)
![Lizenz](https://img.shields.io/badge/Lizenz-MIT-green)

> Die Rezeptdaten kommen von der kostenlosen [TheMealDB](https://www.themealdb.com/api.php)-API.

## Worum geht's

Der Rezeptfinder ist eine kleine Web-App, die zeigt, wie man API-Integration, State-Management, Routing und ein ansprechendes UI sauber zusammenbringt. Beim Start lädt die App eine zufällige Auswahl beliebter Rezepte. Über die Suchleiste kann man gezielt nach Rezeptnamen oder Hauptzutaten suchen, über die Kategorie-Chips nach Gerichtstypen filtern.

Jedes Rezept hat seine eigene Detailseite mit Zutatenliste, Schritt-für-Schritt-Anleitung und einer geschätzten Zubereitungszeit plus Schwierigkeitsgrad. Favoriten landen im Local Storage des Browsers und überstehen so auch ein Neuladen der Seite.

## Features

* 🔍 Rezeptsuche nach Name oder Hauptzutat (umschaltbar)
* 🏷️ Kategoriefilter mit deutschen Labels (Frühstück, Vegetarisch, Desserts, Hähnchen, Pasta und mehr)
* 📄 Detailseite mit Zutaten, Anleitung, Zubereitungszeit und Schwierigkeitsgrad
* ❤️ Favoriten markieren und wiederfinden, persistent im Local Storage
* 🖼️ Appetitliche UI mit Bildern, warmen Farben und sanften Animationen
* 📱 Responsive, läuft auf Handy, Tablet und Desktop
* 🔒 Sicherer API-Proxy, der API-Key bleibt serverseitig
* ⚡ Caching der API-Antworten für schnelle Ladezeiten
* 🎥 Video- und Quellen-Links, sofern das Rezept welche mitbringt

## Screenshots

> Die Bilder hier sind nur Platzhalter. Nach dem ersten Start kannst du eigene Screenshots reinpacken (z.B. in `docs/`).

| Startseite & Suche | Detailseite | Favoriten |
| :---: | :---: | :---: |
| ![Startseite](docs/screenshot-home.png) | ![Detailseite](docs/screenshot-detail.png) | ![Favoriten](docs/screenshot-favorites.png) |

## Tech-Stack

| Bereich | Womit |
| --- | --- |
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Sprache | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Daten-API | [TheMealDB](https://www.themealdb.com/api.php) |
| State | React Hooks (`useState`, `useEffect`, `useCallback`) plus Custom Hook |
| Persistenz | Browser Local Storage |

## Setup

So bekommst du das Projekt lokal zum Laufen.

### 1. Repo klonen

```bash
git clone https://github.com/<dein-benutzername>/rezeptfinder.git
cd rezeptfinder
```

### 2. Pakete installieren

```bash
npm install
```

### 3. Umgebungsvariablen einrichten (optional)

```bash
cp .env.example .env.local
```

Mehr dazu im Abschnitt [API-Setup](#api-setup) weiter unten. Für den Anfang musst du hier eigentlich nichts machen.

### 4. Dev-Server starten

```bash
npm run dev
```

Dann [http://localhost:3000](http://localhost:3000) im Browser aufmachen. Fertig.

### Skripte

| Befehl | Was es macht |
| --- | --- |
| `npm run dev` | Startet den Dev-Server |
| `npm run build` | Baut den Produktions-Build |
| `npm run start` | Startet den Produktions-Server |
| `npm run lint` | Checkt den Code mit ESLint |

## API-Setup

Das Projekt nutzt TheMealDB, eine kostenlose, offene Rezept-Datenbank.

Für Entwicklung und Tests gibt's bei TheMealDB den öffentlichen Test-Key `1`. Damit läuft die App sofort und ohne Registrierung, du musst also gar nichts einrichten. Wenn du trotzdem einen eigenen Key benutzen willst (z.B. einen Premium-/Patreon-Key), trägst du ihn in die `.env.local` ein:

```env
# .env.local
MEALDB_API_KEY=dein_schluessel_hier
```

Die `.env.example` dient als Vorlage und zeigt, welche Variablen es gibt. Die `.env.local` steht in der `.gitignore` und sollte niemals committet werden.

> Sicherheit: Der Key wird nur serverseitig in den API-Routen benutzt (`src/app/api/**`) und landet nie im Browser des Nutzers.

## Wie man's benutzt

1. App öffnen. Auf der Startseite siehst du direkt eine zufällige Auswahl beliebter Rezepte.
2. In der Suchleiste „Nach Name" oder „Nach Zutat" wählen, einen Begriff eingeben und auf **Suchen** klicken.
3. Auf einen Kategorie-Chip klicken (z.B. _Desserts_), um nur Rezepte dieser Kategorie zu sehen. Nochmal klicken oder „Alle" wählen setzt den Filter zurück.
4. Auf eine Rezeptkarte klicken, um die komplette Anleitung, Zutaten, Zeit und Schwierigkeit zu sehen.
5. Aufs ❤️-Symbol tippen (auf der Karte oder Detailseite), um ein Rezept zu speichern.
6. Über die Navigationsleiste die Seite **Favoriten** öffnen, um alle gespeicherten Rezepte wiederzufinden.

## Projektstruktur

```
rezeptfinder/
├── public/                       # Statische Assets
├── src/
│   ├── app/
│   │   ├── api/                  # Serverseitige API-Routen (Proxy zu TheMealDB)
│   │   │   ├── search/route.ts   # GET /api/search, Suche/Filter
│   │   │   ├── recipe/[id]/route.ts  # GET /api/recipe/[id], Rezeptdetails
│   │   │   └── categories/route.ts   # GET /api/categories, Kategorienliste
│   │   ├── rezept/[id]/page.tsx  # Dynamische Detailseite (Server Component)
│   │   ├── favoriten/page.tsx    # Favoritenseite (Client Component)
│   │   ├── layout.tsx            # Root-Layout inkl. Navbar & Metadaten
│   │   ├── page.tsx              # Startseite (Suche + Filter + Grid)
│   │   ├── not-found.tsx         # 404-Seite
│   │   └── globals.css           # Globale Styles & Hintergrund
│   ├── components/
│   │   ├── Navbar.tsx            # Navigationsleiste
│   │   ├── SearchBar.tsx         # Suchleiste mit Name/Zutat-Umschalter
│   │   ├── CategoryFilter.tsx    # Kategorie-Chips
│   │   ├── RecipeCard.tsx        # Rezept-Vorschaukarte
│   │   ├── FavoriteButton.tsx    # Herz-Button (Favoriten-Toggle)
│   │   └── MessageState.tsx      # Lade-, Fehler- & Leerzustände
│   └── lib/
│       ├── api.ts                # TheMealDB-Anbindung & Datenaufbereitung
│       ├── types.ts              # Zentrale TypeScript-Typen
│       ├── categories.ts         # Kategorie-Mapping (EN zu DE)
│       └── useFavorites.ts       # Custom Hook für Local-Storage-Favoriten
├── .env.example                  # Vorlage für Umgebungsvariablen
├── .gitignore
├── next.config.mjs               # Bild-Domains & Konfiguration
├── tailwind.config.ts            # Tailwind-Theme (Markenfarben, Animationen)
├── tsconfig.json
└── package.json
```

## Was ich daran spannend fand

* **Sicherer API-Proxy:** Alle externen Aufrufe laufen über Next.js-Route-Handler unter `src/app/api/`. Der API-Key bleibt serverseitig und ist im Browser nicht sichtbar.
* **Abgeleitete Metadaten:** TheMealDB liefert weder Zubereitungszeit noch Schwierigkeitsgrad. In `src/lib/api.ts` rechne ich beides heuristisch aus der Anzahl der Zutaten und Arbeitsschritte aus, ein nettes kleines Beispiel für Datenanreicherung.
* **Saubere Datenaufbereitung:** Die bis zu 20 dynamischen Zutatenfelder und der Fließtext der Anleitung werden in klar typisierte Strukturen (`Ingredient[]`, `string[]`) überführt.
* **Custom Hook `useFavorites`:** Kapselt die Local-Storage-Logik, ist SSR-fest und synchronisiert sich über das `storage`-Event sogar zwischen mehreren Browser-Tabs.
* **Hybrides Rendering:** Die Detailseite ist eine Server Component (gut für SEO inkl. dynamischer `generateMetadata`), interaktive Teile wie der Favoriten-Button sind gezielt Client Components.
* **Konsistente UI-Zustände:** Wiederverwendbare Lade-Skelette, Fehler- und Leerzustände sorgen für ein einheitliches Erscheinungsbild.
* **Responsives, animiertes Design:** Warme Markenfarben, sanfte Hover-Effekte und ein adaptives Grid (1 zu 2 zu 4 Spalten).

## Ideen für später

Ein paar Sachen, die ich vielleicht noch einbaue:

* 🌐 Mehrsprachigkeit und Übersetzung der Anleitungen ins Deutsche
* 👤 Benutzerkonten mit serverseitiger Speicherung der Favoriten
* 🛒 Einkaufsliste aus den Zutaten eines oder mehrerer Rezepte generieren
* 🍽️ Wochen-Menüplaner mit Drag-and-drop
* 🔎 Erweiterte Filter (mehrere Zutaten, Region/Küche, Allergene)
* ⭐ Bewertungen und Notizen zu eigenen Rezepten
* 📦 PWA-Support für Offline-Nutzung und Installation auf dem Handy
* 🧪 Tests mit Jest und React Testing Library

## Lizenz

MIT. Mach damit, was du willst.

Rezeptdaten und Bilder: © [TheMealDB](https://www.themealdb.com/).
