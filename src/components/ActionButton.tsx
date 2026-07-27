import { useCopyFeedback } from "../lib/useCopyFeedback";

interface ActionButtonProps {
  label: string;
  text: string;
}

export default function ActionButton({ label, text }: ActionButtonProps) {
  const { copied, copy } = useCopyFeedback();

  return (
    <button
      type="button"
      onClick={() => copy(text)}
      className="flex-1 rounded border border-shell-border px-3 py-2 text-sm text-shell-text hover:border-[var(--accent)]"
    >
      {copied ? "Copiado" : label}
    </button>
  );
}
