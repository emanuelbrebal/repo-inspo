import type { AcervoEntry } from "./types";

export function buildBriefing(entry: AcervoEntry): string {
  if (entry.briefing_override) return entry.briefing_override;

  return [
    `Estética: ${entry.familia_estetica} — ${entry.vocabulario.join(", ")}`,
    `Referência: ${entry.arquivo} — replique a sensação, não o conteúdo. Layout, texto e imagens são seus; o que se repete é o tratamento.`,
    `Intenção: [preencher — o que o usuário precisa sentir e qual decisão ele vai tomar]`,
    `Guardrails: sempre ${entry.guardrails.sempre.join(", ")}. Nunca ${entry.guardrails.nunca.join(", ")}.`,
  ].join("\n");
}
