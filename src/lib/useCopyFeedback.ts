import { useRef, useState } from "react";

export function useCopyFeedback(duration = 1500) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  function copy(text: string) {
    navigator.clipboard.writeText(text);
    setCopied(true);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), duration);
  }

  return { copied, copy };
}
