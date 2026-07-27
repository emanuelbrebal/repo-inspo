import type { SwatchPaleta } from "../lib/types";
import { useCopyFeedback } from "../lib/useCopyFeedback";

export default function PaletteSwatch({ hex, nome, papel }: SwatchPaleta) {
  const { copied, copy } = useCopyFeedback();

  return (
    <button
      type="button"
      onClick={() => copy(hex)}
      title={nome ?? papel}
      className="flex items-center gap-2 rounded border border-shell-border px-2 py-1 text-left hover:border-shell-text-secondary"
    >
      <span
        className="h-4 w-4 shrink-0 rounded-sm border border-shell-border"
        style={{ backgroundColor: hex }}
        aria-hidden="true"
      />
      <span className="font-mono text-xs text-shell-text">{copied ? "Copiado" : hex}</span>
      <span className="font-mono text-[10px] uppercase text-shell-text-secondary">{papel}</span>
    </button>
  );
}
