import { useEffect, useMemo, useRef, useState } from "react";
import acervoData from "../data/acervo.json";
import Drawer from "./components/Drawer";
import FilterBar from "./components/FilterBar";
import Grid from "./components/Grid";
import Logo from "./components/Logo";
import type { AcervoEntry, Categoria } from "./lib/types";

const entries = acervoData as AcervoEntry[];

export default function App() {
  const [query, setQuery] = useState("");
  const [categoria, setCategoria] = useState<Categoria | "todas">("todas");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (categoria !== "todas" && entry.categoria !== categoria) return false;
      if (!q) return true;
      const haystack = [entry.titulo, ...entry.vocabulario, ...(entry.tags ?? [])].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }, [query, categoria]);

  useEffect(() => {
    setFocusedIndex(0);
  }, [query, categoria]);

  const selectedEntry = entries.find((entry) => entry.id === selectedId) ?? null;
  const focusedEntry = filtered[focusedIndex];

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

      if (e.key === "Escape") {
        setSelectedId(null);
        return;
      }

      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        searchRef.current?.focus();
        return;
      }

      if (isTyping) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        if (focusedEntry) setSelectedId(focusedEntry.id);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filtered, focusedEntry]);

  return (
    <div className="min-h-screen bg-shell-bg text-shell-text">
      <header className="flex items-center gap-2 border-b border-shell-border p-4">
        <Logo />
        <span className="text-sm tracking-wide">Repo Inspo</span>
      </header>

      <FilterBar ref={searchRef} categoria={categoria} onCategoriaChange={setCategoria} query={query} onQueryChange={setQuery} />

      <main className="p-4">
        {filtered.length === 0 ? (
          <div className="space-y-3 py-16 text-center">
            <p className="text-sm text-shell-text-secondary">Nenhuma referência bate com esse filtro.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategoria("todas");
              }}
              className="rounded border border-shell-border px-3 py-1 text-sm text-shell-text hover:border-shell-text-secondary"
            >
              Limpar busca
            </button>
          </div>
        ) : (
          <Grid entries={filtered} focusedId={focusedEntry?.id ?? null} selectedId={selectedId} onSelect={setSelectedId} />
        )}
      </main>

      <Drawer entry={selectedEntry} onClose={() => setSelectedId(null)} />
    </div>
  );
}
