import type { AcervoEntry } from "../lib/types";

interface CardProps {
  entry: AcervoEntry;
  focused: boolean;
  selected: boolean;
  onSelect: () => void;
}

export default function Card({ entry, focused, selected, onSelect }: CardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`overflow-hidden rounded border bg-shell-surface text-left ${
        selected ? "border-shell-text" : "border-shell-border"
      } ${focused ? "ring-2 ring-shell-text-secondary" : ""}`}
    >
      <img
        src={`/${entry.arquivo}`}
        alt={entry.titulo}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="space-y-1 p-3">
        <p className="line-clamp-2 text-sm text-shell-text">{entry.titulo}</p>
        <span className="inline-block font-mono text-xs uppercase tracking-wide text-shell-text-secondary">
          {entry.categoria}
        </span>
      </div>
    </button>
  );
}
