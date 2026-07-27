import { useState } from "react";
import type { AcervoEntry } from "../lib/types";
import { buildBriefing } from "../lib/briefing";
import { buildPaletteCss } from "../lib/paleta";
import ActionButton from "./ActionButton";
import CopyChip from "./CopyChip";
import PaletteSwatch from "./PaletteSwatch";

interface DrawerProps {
  entry: AcervoEntry | null;
  onClose: () => void;
}

export default function Drawer({ entry, onClose }: DrawerProps) {
  const [fullscreen, setFullscreen] = useState(false);
  const accentHex = entry?.paleta.find((s) => s.papel === "acento")?.hex ?? "#8B9296";

  return (
    <>
      <div
        className={`fixed inset-y-0 right-0 z-20 w-full max-w-md overflow-y-auto border-l border-shell-border bg-shell-surface transition-transform duration-200 ease-out motion-reduce:transition-none ${
          entry ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ "--accent": accentHex } as React.CSSProperties}
      >
        {entry && (
          <div className="flex flex-col">
            <div className="h-1" style={{ backgroundColor: accentHex }} aria-hidden="true" />

            <div className="flex items-center justify-between border-b border-shell-border p-4">
              <h2 className="text-sm text-shell-text">{entry.titulo}</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar"
                className="font-mono text-xs text-shell-text-secondary hover:text-shell-text"
              >
                esc
              </button>
            </div>

            <button type="button" onClick={() => setFullscreen(true)} className="block">
              <img src={`/${entry.arquivo}`} alt={entry.titulo} className="w-full object-cover" />
            </button>

            <div className="space-y-4 p-4">
              <div>
                <p className="mb-2 text-sm text-shell-text">{entry.familia_estetica}</p>
                <div className="flex flex-wrap gap-1">
                  {entry.vocabulario.map((termo) => (
                    <CopyChip key={termo} label={termo} value={termo} />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {entry.paleta.map((swatch) => (
                  <PaletteSwatch key={swatch.hex} {...swatch} />
                ))}
              </div>

              <div>
                <p className="mb-1 font-mono text-xs uppercase text-shell-text-secondary">Por que funciona</p>
                <ul className="list-inside list-disc space-y-1 text-sm text-shell-text">
                  {entry.por_que_funciona.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              {(entry.quando_usar || entry.quando_evitar) && (
                <div className="space-y-1 text-sm text-shell-text">
                  {entry.quando_usar && (
                    <p>
                      <span className="text-shell-text-secondary">Quando usar: </span>
                      {entry.quando_usar}
                    </p>
                  )}
                  {entry.quando_evitar && (
                    <p>
                      <span className="text-shell-text-secondary">Quando evitar: </span>
                      {entry.quando_evitar}
                    </p>
                  )}
                </div>
              )}

              <div>
                <p className="mb-1 font-mono text-xs uppercase text-shell-text-secondary">Briefing</p>
                <pre className="whitespace-pre-wrap rounded border border-shell-border bg-shell-bg p-2 font-mono text-xs text-shell-text">
                  {buildBriefing(entry)
                    .split("\n")
                    .map((line, i) => (
                      <span
                        key={i}
                        style={line.startsWith("Intenção") ? { color: accentHex } : undefined}
                        className={line.startsWith("Intenção") ? "italic underline decoration-dotted" : undefined}
                      >
                        {line}
                        {"\n"}
                      </span>
                    ))}
                </pre>
              </div>

              <div className="flex gap-2">
                <ActionButton label="Copiar briefing" text={buildBriefing(entry)} />
                <ActionButton label="Copiar prompt de imagem" text={entry.prompt_imagem} />
                <ActionButton label="Copiar paleta como CSS" text={buildPaletteCss(entry)} />
              </div>

              {(entry.fonte?.url || entry.fonte?.autor || entry.capturado_em) && (
                <p className="text-xs text-shell-text-secondary">
                  {entry.fonte?.url && (
                    <a href={entry.fonte.url} target="_blank" rel="noreferrer" className="underline">
                      {entry.fonte.url}
                    </a>
                  )}
                  {entry.fonte?.autor && ` · ${entry.fonte.autor}`}
                  {entry.capturado_em && ` · ${entry.capturado_em}`}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {fullscreen && entry && (
        <div
          className="fixed inset-0 z-30 flex cursor-zoom-out items-center justify-center bg-black/90"
          onClick={() => setFullscreen(false)}
        >
          <img src={`/${entry.arquivo}`} alt={entry.titulo} className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </>
  );
}
