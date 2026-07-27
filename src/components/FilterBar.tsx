import { forwardRef } from "react";
import type { Categoria } from "../lib/types";

const CATEGORIAS: Categoria[] = [
  "hero",
  "paleta",
  "tipografia",
  "navegacao",
  "card-grid",
  "formulario",
  "dashboard",
  "landing-completa",
  "motion",
  "ilustracao",
];

interface FilterBarProps {
  categoria: Categoria | "todas";
  onCategoriaChange: (categoria: Categoria | "todas") => void;
  query: string;
  onQueryChange: (query: string) => void;
}

const FilterBar = forwardRef<HTMLInputElement, FilterBarProps>(function FilterBar(
  { categoria, onCategoriaChange, query, onQueryChange },
  ref,
) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-shell-border p-4">
      <select
        value={categoria}
        onChange={(e) => onCategoriaChange(e.target.value as Categoria | "todas")}
        className="rounded border border-shell-border bg-shell-surface px-2 py-1 font-mono text-sm text-shell-text"
      >
        <option value="todas">todas categorias</option>
        {CATEGORIAS.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <input
        ref={ref}
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Buscar por título, vocabulário ou tag... ( / )"
        className="min-w-[200px] flex-1 rounded border border-shell-border bg-shell-surface px-3 py-1 text-sm text-shell-text placeholder:text-shell-text-secondary"
      />
    </div>
  );
});

export default FilterBar;
