import { useCopyFeedback } from "../lib/useCopyFeedback";

interface CopyChipProps {
  label: string;
  value: string;
}

export default function CopyChip({ label, value }: CopyChipProps) {
  const { copied, copy } = useCopyFeedback();

  return (
    <button
      type="button"
      onClick={() => copy(value)}
      className="rounded border border-shell-border px-2 py-1 text-xs font-mono text-shell-text-secondary hover:text-shell-text hover:border-shell-text-secondary"
    >
      {copied ? "Copiado" : label}
    </button>
  );
}
