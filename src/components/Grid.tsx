import type { AcervoEntry } from "../lib/types";
import Card from "./Card";

interface GridProps {
  entries: AcervoEntry[];
  focusedId: string | null;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function Grid({ entries, focusedId, selectedId, onSelect }: GridProps) {
  return (
    <div
      key={entries.map((entry) => entry.id).join(",")}
      className="grid grid-cols-2 gap-4 motion-safe:animate-fade-in sm:grid-cols-3 lg:grid-cols-4"
    >
      {entries.map((entry) => (
        <Card
          key={entry.id}
          entry={entry}
          focused={entry.id === focusedId}
          selected={entry.id === selectedId}
          onSelect={() => onSelect(entry.id)}
        />
      ))}
    </div>
  );
}
