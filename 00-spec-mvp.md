# Acervo — spec do MVP

Biblioteca pessoal de referências visuais. Transforma uma pasta bagunçada de screenshots em um sistema consultável que devolve, por referência, o vocabulário técnico e dois artefatos prontos para colar: um prompt de imagem e um brief estético.

## Problema

Screenshots de design bom acumulam em `~/Downloads` e nunca são reusados. Quando chega a hora de pedir uma UI para a IA, o pedido sai do zero, em linguagem vaga, e o resultado é o default do modelo. O gargalo não é gosto — é vocabulário: falta a ponte entre "gostei disso" e uma instrução que o modelo consegue executar.

## Proposta

Um app web local que indexa as referências, extrai metadados estruturados de cada uma via Claude Code, e expõe botões de cópia que emitem instrução pronta. Cada referência vira um bloco de partida, não um ponto de partida.

## Decisões de arquitetura

**Stack: Vite + React + TypeScript + Tailwind. Sem backend.**
Não há multiusuário, autenticação, escrita concorrente nem lógica de servidor. Laravel + Postgres + Redis aqui seria infra sem carga. O app é `npm run dev` local; build estático opcional para Vercel se um dia quiser acessar do celular.

**Dados: um arquivo `data/acervo.json`. Não SQLite.**
Sem backend, SQLite no browser significa sql.js compilado para WASM — cerca de 1MB de bundle e uma camada de query para consultar dezenas de registros que cabem inteiros na memória. JSON é editável pelo Claude Code sem tooling, git-diffável (você revisa o que a IA escreveu na entrada) e portátil.

O gatilho real de migração não é tamanho, é busca: quando você quiser full-text sobre `por_que_funciona` e `vocabulario` com ranking, aí SQLite com FTS5 passa a valer — e nesse ponto o app já precisa de um processo Node servindo, não mais um estático. Até lá, filtro em array com `Array.filter` resolve com folga. Referência de escala: 300 entradas de ~2KB dão um JSON de 600KB, que parseia em milissegundos.

**Imagens: `public/refs/<slug>.webp`, versionadas no próprio repositório.**
Ficam no git junto com os dados — o acervo é um artefato único, não um app com storage externo. A condição para isso funcionar é normalização na ingestão: toda imagem entra convertida para WebP, largura máxima de 1600px, qualidade 82. Isso derruba um screenshot típico de 2MB para algo entre 120 e 300KB.

Com esse teto, 300 referências ocupam menos de 90MB e o repositório continua clonável sem Git LFS. Sem normalização, os mesmos 300 screenshots passam de 600MB — e como git não faz delta em binário, cada reprocessamento de imagem grava o arquivo inteiro de novo no histórico, que nunca encolhe.

O original não é preservado. Para olhar uma referência de design, 1600px é mais que suficiente; guardar o original dobra o peso do repositório para um caso de uso que não existe. Se um dia precisar, o campo `fonte.url` diz de onde recapturar.

**Ingestão: comando no Claude Code, não upload pelo browser.**
Você joga arquivos em `inbox/`, roda o comando, o Claude analisa cada imagem, escreve a entrada e move o arquivo. Zero UI de upload para construir e manter.

## Modelo de dados

Schema completo e comentado em `schema.json`. Campos que carregam o valor do sistema:

| Campo | Papel |
|---|---|
| `categoria` | Eixo primário de navegação: padrão visual/componente — hero, paleta, tipografia, navegação, card-grid, formulário, dashboard, landing-completa, motion, ilustração |
| `tipo_produto` | Eixo secundário de navegação: tipo de produto/contexto — landing page, admin dashboard, saas, e-commerce, portfolio, blog, documentação, app mobile, institucional, editorial. Opcional, independente de `categoria` |
| `familia_estetica` + `vocabulario` | Os 5 a 8 termos que você vai colar no campo Estética do brief |
| `paleta` | Hex extraídos da imagem, com papel declarado (fundo, texto, acento, superfície, borda) |
| `por_que_funciona` | 3 a 5 bullets em vocabulário técnico — é aqui que você aprende a nomear o próprio gosto |
| `guardrails` | Constantes e banimentos derivados daquela referência |
| `prompt_imagem` | Prompt pronto para gerar um visual novo na mesma estética |

O campo `briefing` **não é armazenado**. Ele é montado em runtime a partir dos campos estruturados, para não existir duas fontes de verdade. Existe um `briefing_override` opcional para quando você quiser afinar um caso na mão.

Template de montagem do briefing (função `buildBriefing(entry)`):

```text
Estética: {familia_estetica} — {vocabulario.join(", ")}
Referência: {arquivo} — replique a sensação, não o conteúdo. Layout, texto e imagens são seus; o que se repete é o tratamento.
Intenção: [preencher — o que o usuário precisa sentir e qual decisão ele vai tomar]
Guardrails: sempre {guardrails.sempre.join(", ")}. Nunca {guardrails.nunca.join(", ")}.
```

A linha de Intenção sai como placeholder de propósito: ela é a única que depende do projeto de destino, não da referência. Marcar isso na UI (texto em itálico, cor de atenção) evita que você cole um brief pela metade.

## Interface

**Tela única, dois painéis.**

Grade de cards à esquerda: thumbnail, título, chip da categoria. Filtro por categoria no topo, campo de busca que casa contra título, vocabulário e tags. Atalho `/` foca a busca.

Painel de detalhe à direita, em drawer — não em modal centralizado, para a grade continuar visível e a comparação entre referências ficar barata. Conteúdo do painel, nesta ordem:

1. Imagem em tamanho grande, clicável para abrir em tela cheia
2. Família estética + chips de vocabulário (cada chip copiável ao clique)
3. Swatches de paleta, cada um com hex em monospace e cópia ao clique
4. `por que funciona` — a lista de bullets
5. `quando usar` / `quando evitar`
6. Três botões de ação, lado a lado: **Copiar briefing**, **Copiar prompt de imagem**, **Copiar paleta como CSS**
7. Fonte da referência (link, autor, data de captura), em texto pequeno

Feedback de cópia: o rótulo do botão vira "Copiado" por 1,5s. Sem toast.

Teclado: `esc` fecha o drawer, `↑ ↓` navegam entre cards, `enter` abre.

## Direção visual do app

A regra que governa tudo: **o app não pode ter opinião estética que compita com o conteúdo dele.** Uma biblioteca de referências com identidade forte polui a leitura das referências.

- Shell em cinza neutro puro, sem viés de temperatura. Fundo `#16181A`, superfície `#1E2124`, borda `#2C3033`, texto `#E6E8E9`, texto secundário `#8B9296`.
- **Não existe cor de acento fixa.** O acento do painel de detalhe é derivado em runtime do hex de papel `acento` da referência selecionada. A interface literalmente veste a cor daquilo que você está olhando. Esse é o elemento-assinatura do app.
- Tipografia em dois papéis: uma grotesca neutra para UI e leitura, e uma monospace para todo metadado — hex, termos de vocabulário, nomes de arquivo, tags. Metadado em mono comunica "isto é um valor que você vai copiar", não "isto é texto".
- Sem sombra, sem gradiente, raio de 4px. A única superfície com brilho é a imagem da referência.
- Motion: apenas o slide do drawer (200ms, ease-out) e o fade dos cards ao filtrar. Nada mais.

## Fases

**Fase 0 — provar o formato.** Scaffold do projeto + 5 entradas preenchidas na mão em `acervo.json`, sem UI nenhuma. Se o schema não estiver bom, isso aparece aqui, custando 30 minutos em vez de um dia.

**Fase 1 — leitura.** Grade, filtro, busca, drawer de detalhe, os três botões de cópia. Este é o MVP entregável: a partir daqui o sistema já tem utilidade real.

**Fase 2 — ingestão.** Comando `/analisar` no Claude Code lendo `inbox/`, aplicando `prompt-analise-referencia.md`, escrevendo em `acervo.json` e movendo o arquivo para `public/refs/`.

**Fase 3 — opcional.** Seleção múltipla com briefing fundido (puxa vocabulário de 2 a 3 referências e concilia os guardrails), export do acervo em markdown, deploy estático.

## Fora de escopo

Autenticação, multiusuário, upload pelo browser, banco de dados, backend, scraping automático de sites, edição de metadados pela UI (edite o JSON direto), versionamento de entradas, tema claro.

## Critérios de aceite do MVP

1. `npm run dev` sobe o app com as entradas de `acervo.json` renderizadas em grade.
2. Filtrar por categoria e buscar por um termo de vocabulário reduz a grade corretamente.
3. Abrir uma referência mostra imagem, vocabulário, paleta com hex e a lista de `por que funciona`.
4. **Copiar briefing** coloca no clipboard um bloco de 4 linhas no formato do brief estético, com a linha de Intenção marcada como pendente.
5. **Copiar prompt de imagem** coloca no clipboard o prompt daquela entrada, sem edição manual necessária.
6. O acento do painel muda conforme a referência selecionada.
7. Entrada nova adicionada à mão no `acervo.json` aparece no app sem tocar em código.
