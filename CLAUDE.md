# Acervo

Biblioteca pessoal de referências visuais. App local, monousuário, sem backend.
Spec completa em `00-spec-mvp.md`. Schema dos dados em `schema.json`.

## Stack

Vite + React 18 + TypeScript + Tailwind. Sem roteador, sem gerenciador de estado, sem backend, sem banco.
Estado de UI em `useState`. Dados carregados por `import` estático do JSON.

## Estrutura

```
data/acervo.json          array de entradas conforme schema.json
data/schema.json          contrato dos dados
public/refs/              imagens normalizadas, versionadas no git
inbox/                    screenshots brutos aguardando ingestão — gitignored
scripts/normalizar.mjs    converte imagem bruta em WebP 1600px
scripts/validar-repos.mjs valida data/repositorios.json contra o schema
data/repositorios.json    repositórios de referência (array, append-only)
data/schema-repositorios.json contrato desses dados
src/
  App.tsx
  components/
  lib/briefing.ts         monta o texto do briefing a partir de uma entrada
  lib/types.ts            tipos derivados do schema
.claude/commands/analisar.md
.claude/commands/salvar-repo.md
```

`.gitignore` precisa conter `inbox/` e `node_modules/`. Todo o resto — dados, imagens normalizadas, prompts e comandos — é versionado. O repositório é o acervo inteiro.

## Comandos

- `npm run dev` — sobe o app
- `npm run build` — build estático
- `npm run typecheck` — `tsc --noEmit`
- `npm run validar:repos` — valida `data/repositorios.json`

## Regras de dados

- `data/acervo.json` é **append-only** em operação normal. Adicione entradas no fim do array. Não reordene, não reescreva o arquivo inteiro, não remova entradas existentes sem pedido explícito.
- Antes de gravar, valide a entrada contra `schema.json`. Entrada inválida não entra.
- `id` precisa ser único. Se colidir, sufixe com `-2`.
- Todo hex em `paleta` vem de amostragem da própria imagem. Não estime cor de memória e não invente hex plausível.
- Exatamente uma entrada de `paleta` com `papel: "acento"`.
- Nome de fonte a partir de screenshot é palpite. Quando não houver certeza, descreva a classe tipográfica e marque `confianca: "baixa"` em vez de afirmar um nome. Chute com confiança declarada é pior que descrição honesta.
- Imagens vivem em `public/refs/`. Nome do arquivo casa com o `id`.
- `vocabulario`, `guardrails` e `prompt_imagem` são agnósticos a cor: descrevem o **papel** funcional da cor ("acento vibrante isolado do resto", "fundo em cor sólida chapada"), nunca o tom específico ("roxo", "azul"). Cor concreta só vive no campo `paleta` — é amostra de referência, não prescrição. Ao gerar algo novo a partir de uma entrada, a cor vem do projeto de destino, não da referência.
- Uma captura com mais de um componente distinto (hero, card-grid, formulário etc.) vira múltiplas entradas — uma por componente, cada uma com sua própria imagem recortada via `scripts/normalizar.mjs` (parâmetro `recorte`). Entradas nascidas da mesma captura compartilham `grupo_captura` (mesmo slug-base). Não crie uma entrada "página inteira" redundante às dos componentes, a menos que a composição completa em si seja a assinatura (ex.: ritmo entre seções, padrão de alternância de fundo) — nesse caso ela também leva `grupo_captura` e categoria `landing-completa`.

## Regras de imagem

Nenhuma imagem entra em `public/refs/` sem passar por `scripts/normalizar.mjs`: converte para WebP, redimensiona para largura máxima de 1600px (sem upscale), qualidade 82. Usa `sharp` como devDependency.

Isso não é otimização prematura — é a condição para as imagens caberem no git. Screenshot bruto tem ~2MB; normalizado fica entre 120 e 300KB. Como git não faz delta em binário, arquivo grande gravado no histórico fica lá para sempre, mesmo que você o remova depois.

O arquivo bruto em `inbox/` é descartado após a ingestão. Não preserve original: 1600px é suficiente para olhar uma referência de design, e `fonte.url` guarda de onde recapturar.

Se `public/refs/` passar de 150MB, gere thumbnails de 480px em `public/thumbs/` e faça a grade carregar deles — não recomprima os arquivos existentes.

## Regras de UI

- O app não tem cor de acento própria. O acento do painel de detalhe é lido em runtime de `paleta[papel="acento"].hex` da entrada selecionada, aplicado via CSS custom property.
- Shell neutro: fundo `#16181A`, superfície `#1E2124`, borda `#2C3033`, texto `#E6E8E9`, texto secundário `#8B9296`.
- Metadados (hex, vocabulário, tags, nome de arquivo) sempre em monospace. UI e prosa em grotesca neutra.
- Raio de 4px, sem sombra, sem gradiente. A única superfície com brilho é a imagem da referência.
- Motion apenas no slide do drawer (200ms ease-out) e no fade dos cards ao filtrar. Respeite `prefers-reduced-motion`.
- Feedback de cópia: o rótulo do botão vira "Copiado" por 1,5s e volta. Sem toast, sem ícone animado.
- Estado vazio de busca traz uma ação, não só a mensagem.

## Regra do briefing

`buildBriefing(entry)` monta 4 linhas a partir dos campos estruturados. Não armazene o texto montado no JSON — a fonte de verdade são os campos. A linha de Intenção sai como placeholder porque depende do projeto de destino, não da referência; renderize esse placeholder em destaque visual para o usuário não colar um brief pela metade.

Se `briefing_override` estiver presente e não-nulo, use-o no lugar do texto montado.

## Repositórios de referência

Além das imagens, o acervo guarda repositórios do GitHub que valem ser relidos. Dados em `data/repositorios.json`, contrato em `data/schema-repositorios.json`, ingestão pelo comando `/salvar-repo`.

- Mesmas regras de `acervo.json`: append-only, sem reordenar, sem remover entrada sem pedido explícito, `id` único (sufixo `-2` se colidir).
- Dedupe por `repo` (`dono/repo`, sem diferenciar maiúsculas). Repositório já salvo não vira entrada nova.
- Todo dado vem de leitura do GitHub no dia: licença, estrelas e último commit são lidos, nunca estimados. O que não puder ser lido fica `null` ou vira lacuna declarada.
- `uso` igual a `copiar-codigo` ou `dependencia` exige licença conhecida.
- Não clone repositório de terceiros para catalogar e não guarde código, trecho de README ou imagem dele aqui. Só a referência e a análise.
- `nota_pessoal` e `projetos_alvo` são só do que o usuário disse.
- Antes de reportar, rode `npm run validar:repos`.

## Ao adicionar código

- Componentes funcionais, props tipadas, sem `any`.
- Sem biblioteca nova sem justificar. A lista atual é suficiente para tudo em `00-spec-mvp.md`.
- Rode `npm run typecheck` antes de reportar uma fase concluída, e confira cada critério de aceite da spec contra o app rodando — não contra o que o código parece fazer.
