import type { AcervoEntry } from "./types";

export function buildPaletteCss(entry: AcervoEntry): string {
  const linhas = entry.paleta.map((swatch) => `  --${swatch.papel}: ${swatch.hex};`);
  return [":root {", ...linhas, "}"].join("\n");
}
