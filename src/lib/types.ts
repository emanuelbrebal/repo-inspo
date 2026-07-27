export type Categoria =
  | "hero"
  | "paleta"
  | "tipografia"
  | "navegacao"
  | "card-grid"
  | "formulario"
  | "dashboard"
  | "landing-completa"
  | "motion"
  | "ilustracao";

export type TipoProduto =
  | "landing page"
  | "admin dashboard"
  | "saas"
  | "e-commerce"
  | "portfolio"
  | "blog"
  | "documentacao"
  | "app mobile"
  | "institucional"
  | "editorial";

export type PapelPaleta = "fundo" | "superficie" | "texto" | "texto-secundario" | "acento" | "borda";

export type Confianca = "alta" | "media" | "baixa";

export interface Fonte {
  url: string | null;
  autor: string | null;
  produto: string | null;
}

export interface SwatchPaleta {
  hex: string;
  nome?: string;
  papel: PapelPaleta;
}

export interface Tipografia {
  display?: string;
  corpo?: string;
  observacao?: string;
  confianca?: Confianca;
}

export interface Guardrails {
  sempre: string[];
  nunca: string[];
}

export interface AcervoEntry {
  id: string;
  titulo: string;
  arquivo: string;
  capturado_em?: string;
  fonte?: Fonte;
  categoria: Categoria;
  tipo_produto?: TipoProduto;
  familia_estetica: string;
  vocabulario: string[];
  paleta: SwatchPaleta[];
  tipografia?: Tipografia;
  layout?: string;
  assinatura?: string;
  por_que_funciona: string[];
  quando_usar?: string;
  quando_evitar?: string;
  guardrails: Guardrails;
  prompt_imagem: string;
  briefing_override?: string | null;
  tags?: string[];
  grupo_captura?: string;
}
