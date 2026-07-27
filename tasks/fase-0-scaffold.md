# Fase 0 — Scaffold do projeto Acervo

**Gate:** Livre
**Origem do plano:** `docs/ORDEM-EXECUCAO.md` (Passo 1) + `00-spec-mvp.md` + `CLAUDE.md`
**Escopo desta execução:** apenas scaffold técnico (Vite + React + TS + Tailwind) e estrutura de diretórios. Sem UI. Sem as 5 entradas manuais em `data/acervo.json` — `inbox/` está vazio, essa etapa fica pendente para quando houver screenshots.

## Checklist de execução

1. [x] Scaffold Vite + React + TypeScript (`package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`)
2. [x] Instalar e configurar Tailwind CSS
3. [x] Instalar `sharp` como devDependency (usado por `scripts/normalizar.mjs`)
4. [x] Criar `.gitignore` com `inbox/` e `node_modules/`
5. [x] Criar estrutura de diretórios: `public/refs/`, `inbox/`, `src/components/`, `src/lib/`
6. [x] Criar `src/lib/types.ts` com tipos TS derivados de `data/schema.json` (sem `any`), incluindo o novo campo `tipo_produto`
7. [x] Criar stub de `src/lib/briefing.ts` (assinatura de `buildBriefing(entry)`, sem lógica de UI — implementação completa é Fase 1)
8. [x] Criar stub de `scripts/normalizar.mjs`
9. [x] Criar `data/acervo.json` vazio (`[]`) — append-only, sem entradas nesta fase
10. [x] Validar `npm run dev`, `npm run build`, `npm run typecheck`

## Desvio do plano

Durante a execução, o usuário pediu para adicionar um eixo de categorização por tipo de produto ("landing page", "admin dashboard" e afins). Confirmado via pergunta que seria um campo novo e separado, não uma expansão do enum `categoria` existente. Adicionado `tipo_produto` em `data/schema.json`, `00-spec-mvp.md` e `src/lib/types.ts` (enum `TipoProduto`). Fora do checklist original, mas dentro do escopo de "setup inicial" pedido pelo usuário.

## Stage de Execução — Entregáveis

| # | Descrição | Caminho | Status |
|---|---|---|---|
| 1 | Manifesto do projeto e scripts npm | `package.json` | ✅ |
| 2 | Ignorar `node_modules/`, `inbox/`, `dist/` | `.gitignore` | ✅ |
| 3 | Config TS (strict, bundler resolution) | `tsconfig.json` | ✅ |
| 4 | Config Vite + plugin React | `vite.config.ts` | ✅ |
| 5 | HTML raiz | `index.html` | ✅ |
| 6 | Config Tailwind com paleta shell neutra | `tailwind.config.js` | ✅ |
| 7 | Config PostCSS | `postcss.config.js` | ✅ |
| 8 | Diretivas Tailwind | `src/index.css` | ✅ |
| 9 | Entry point React | `src/main.tsx` | ✅ |
| 10 | Placeholder sem UI (Fase 0) | `src/App.tsx` | ✅ |
| 11 | Tipos derivados do schema (incl. `tipo_produto`) | `src/lib/types.ts` | ✅ |
| 12 | Stub de `buildBriefing` | `src/lib/briefing.ts` | ✅ |
| 13 | Stub de normalização de imagem (sharp) | `scripts/normalizar.mjs` | ✅ |
| 14 | Array vazio, append-only | `data/acervo.json` | ✅ |
| 15 | Diretórios vazios versionáveis | `public/refs/.gitkeep`, `src/components/.gitkeep` | ✅ |
| 16 | Novo campo de categorização por produto | `data/schema.json` | ✅ |
| 17 | Tabela de campos atualizada | `00-spec-mvp.md` | ✅ |

## Stage de Execução — Validação

| Critério de aceite | Resultado | Observação |
|---|---|---|
| `npm run dev` roda sem erro | ✅ | Vite sobe em `http://localhost:5173/` em ~430ms |
| `npm run build` roda sem erro | ✅ | `tsc --noEmit && vite build` — 31 módulos, build em 1.8s |
| `npm run typecheck` roda sem erro | ✅ | Sem erros de tipo |
| Estrutura de diretórios bate com `CLAUDE.md` | ✅ | `data/`, `public/refs/`, `inbox/`, `scripts/`, `src/{App.tsx,components/,lib/}` presentes |
| `.gitignore` correto | ✅ | Contém `node_modules/`, `inbox/`, `dist/` |
| Nenhuma UI construída | ✅ | `App.tsx` é placeholder de uma linha |
| `src/lib/types.ts` sem `any`, reflete schema | ✅ | Inclui `TipoProduto` novo |
| `npm install` sem erro bloqueante | ⚠️ | 3 vulnerabilidades (1 moderate, 2 high) reportadas pelo `npm audit` — não bloqueiam scaffold, mas revisar antes de produção. `sharp`/`esbuild` com scripts de instalação pendentes de aprovação (`allow-scripts`) — não afeta `dev`/`build`/`typecheck`, mas normalizar.mjs pode falhar em runtime até aprovar |

## Adendo — Nome do projeto e logo

Pedido posterior do usuário: nomear o projeto "Repo Inspo" e gerar uma logo. Tentativa de usar uma "skill de branding kit do taste" — não encontrada em nenhum marketplace instalado; usuário optou por não instalar `taste-cli` (pacote npm de terceiro não verificado) e seguir com a skill `design` já disponível localmente. Geração via IA (Gemini Nano Banana) falhou por cota zerada (`429 RESOURCE_EXHAUSTED`, `limit: 0` para o modelo de imagem no free tier) mesmo após configurar a `GEMINI_API_KEY` fornecida pelo usuário — chave usada apenas na sessão, não persistida em nenhum arquivo do repositório. Usuário optou então por marca desenhada à mão em SVG.

| # | Descrição | Caminho | Status |
|---|---|---|---|
| 18 | Logo (frame de viewfinder + quadrado central), tinta escura para uso em fundo claro | `public/logo.svg` | ✅ |
| 19 | Componente React da logo com `currentColor`, para uso no shell escuro do app | `src/components/Logo.tsx` | ✅ |
| 20 | Header com logo + nome no app | `src/App.tsx` | ✅ |
| 21 | Título da aba + favicon | `index.html` | ✅ |
| 22 | Logo embutida + heading corrigido | `README.md` | ✅ |
| 23 | Nome do pacote alinhado ao nome do repositório | `package.json` (`name: "repo-inspo"`) | ✅ |

Validação: `npm run typecheck` e `npm run build` seguem passando sem erro após as mudanças.

## Critérios de aceite (da spec)

- `npm run dev`, `npm run build`, `npm run typecheck` rodam sem erro
- Estrutura de diretórios bate exatamente com `CLAUDE.md`
- `.gitignore` contém `inbox/` e `node_modules/`
- Nenhuma UI construída — só scaffold
- `src/lib/types.ts` sem `any`, refletindo `data/schema.json` (incluindo `tipo_produto`)
