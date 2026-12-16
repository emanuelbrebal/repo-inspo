# Relatório de limpeza — 16/12/2026

**Só sugestões.** Nada foi removido. Para aplicar, responda com os números que aprova.

## 0. Corrigido nesta revisão (era defeito, não gosto)

- `data/acervo.json` estava **inválido** desde o merge `9122b47` (fusão da branch da Netflix): uma entrada ficou cortada no meio e o app não carregava. Reconstruí as 31 entradas a partir das três versões válidas (`9fc6066`, `80f7d99`, `3bd17ab`), sem conflito de conteúdo entre elas. Batem com as 31 imagens de `public/refs/`.
- `design/README.md`: faltava a linha em branco antes de "E-commerce de moda" (outro resíduo de merge).

## 1. Repositórios — sugestões

| # | Item | Sugestão | Motivo |
|---|---|---|---|
| 1 | Headless UI | mover para "Fora da lista" | último commit em 13/04/2026; Radix (React) e Reka (Vue) já cobrem, e são a base do shadcn que você usa |
| 2 | daisyUI e Flowbite | mover para "Fora da lista" | servem a Blade; seus projetos ativos são Inertia (React/Vue). Flowbite sem commit desde 27/06/2026 |
| 3 | Mantine | remover | biblioteca completa concorrente do shadcn; nenhum projeto seu usa |
| 4 | Heroicons e Iconify | remover | Lucide (padrão do shadcn) e Tabler já cobrem; Phosphor fica só se precisar de pesos/duotone |
| 5 | Anime.js | remover | Motion e GSAP já cobrem o mesmo caso |
| 6 | Lenis | marcar "evitar em loja e painel" | scroll suave não ajuda compra nem tarefa; só para landing editorial |
| 7 | Magic UI e React Bits | marcar "só landing, 1 efeito por página" | catálogos de efeito são a fonte mais comum de "cara de IA"; React Bits tem licença MIT + Commons Clause (restrição comercial) |
| 8 | UI UX Pro Max | atualizar ficha | `estrelas` está `null`; hoje ~160 mil. Uso: checklist, não catálogo de estilos (ver estudo) |

## 2. Acervo de imagens — sugestões

| # | Itens | Sugestão | Motivo |
|---|---|---|---|
| 9 | `dashboard-lms-cards-mockup-roxo`, `dashboard-lms-gamificado-daily-quest-gemas`, `card-grid-cursos-blur-desfoque-bordas`, `card-grid-cursos-admin-fotos-coloridas` | arquivar | capturados para a Docenda (cancelada); o "roxo" e o mockup em tablet são os tiques que o próprio índice manda cortar |
| 10 | As 11 entradas de 27/07/2026 | completar `fonte.url` ou arquivar | estão sem origem (`url`, `autor` e `produto` nulos): não dá para recapturar nem conferir |

"Arquivar" pede uma decisão: apagar (o histórico do git guarda) ou criar um campo `status` no schema. Recomendo apagar as entradas do item 9 e manter as imagens no histórico.

## 3. Galerias e links

| # | Item | Sugestão |
|---|---|---|
| 11 | Godly, Uiverse, Laws of UX, Fonts In Use | conferir se seguem no ar (o índice já marca "não conferido") e tirar a marcação |
| 12 | `.claude/commands/analisar.md` | adicionar `description` no frontmatter (hoje aparece vazio na lista de comandos) |

## 4. O que entrou

- `docs/estudo-padrao-ouro-2026-12.md` — estudo de UNIQLO, Nike, Insider, Baymard e das skills de design.
- Seção "Padrão ouro e kit de execução" em `design/README.md`.
