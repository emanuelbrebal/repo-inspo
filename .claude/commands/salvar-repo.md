---
description: Salva um ou mais repositórios do GitHub como referência em data/repositorios.json
argument-hint: <url ou dono/repo> [mais repos] [-- motivo / projeto alvo]
---

Aja como curador técnico de uma biblioteca pessoal de referências de código e design. Cada entrada precisa ajudar o Emanuel a decidir, meses depois e sem reabrir o repositório, se vale olhar de novo e o que levar dele.

Entrada: $ARGUMENTS
(URLs ou `dono/repo`, separados por espaço ou linha. O que vier depois de `--` é o motivo e/ou o projeto alvo, nas palavras do usuário.)

Contexto:
- Contrato dos dados: `data/schema-repositorios.json`. Arquivo de dados: `data/repositorios.json` (array, append-only). Regras gerais: `CLAUDE.md`, seção "Repositórios de referência".
- Projetos do Emanuel que costumam receber referências: nutriflow (Laravel, Inertia, Vue 3, Tailwind 4, shadcn-vue), acao-entre-amigos (Laravel, Inertia, React 19, Tailwind 4), community-safety-tool (Laravel, Inertia, Vue, Tailwind 4), portfólio (React 19, Vite). Use isso só para sugerir `projetos_alvo` quando o usuário não disse; marque a sugestão no relatório final e não grave sem confirmação.

Para cada repositório:
1. Normalize para `dono/repo` e a URL canônica `https://github.com/dono/repo`. Se já existir entrada com o mesmo `repo` (sem diferenciar maiúsculas), não duplique: informe o `id` existente e pare nesse item. Atualizar uma entrada existente só quando o usuário pedir.
2. Leia o repositório de verdade: página principal e README, árvore de arquivos, `package.json` ou `composer.json` quando houver, licença, estrelas e data do último commit na branch padrão. Use WebFetch/WebSearch ou `gh` (somente leitura). Não clone repositório para isso.
3. Se algo não puder ser lido (repositório privado, apagado, bloqueio de acesso), não preencha por dedução: grave `null` onde o schema permite, ou não grave a entrada e liste o item como lacuna, dizendo o que faltou.
4. Preencha os campos:
   - `descricao`: uma frase em pt-BR, com suas palavras.
   - `categoria`: a dominante, entre as do schema.
   - `o_que_aproveitar`: 1 a 4 itens concretos e verificáveis (uma decisão, uma técnica, uma estrutura de pastas). Proibido adjetivo de humor ("bonito", "limpo", "moderno").
   - `onde_olhar`: só caminhos que você viu na árvore ou abriu, cada um com uma nota curta.
   - `stack`: só o que está declarado em manifesto, README ou árvore.
   - `licenca`: SPDX lido do GitHub, ou `null`. `uso` igual a `copiar-codigo` ou `dependencia` exige licença conhecida; sem ela, use `aprender` ou `referencia-visual`.
   - `projetos_alvo` e `nota_pessoal`: apenas o que o usuário disse. Sem isso, omita `nota_pessoal` ou grave `null`.
   - `status`: `salvo`. `verificado_em`: data de hoje. `estrelas` e `ultimo_commit`: valores lidos, nunca estimados.
   - `id`: `dono-repo` em kebab-case; se colidir, sufixe `-2`.
5. Não guarde código, trecho de README, imagem ou captura do repositório. Guarde só a referência e a sua análise.
6. Anexe ao fim de `data/repositorios.json`, sem reordenar nem reescrever as entradas existentes. Rode `npm run validar:repos`; se falhar, corrija e rode de novo. Entrada inválida não entra.

Ao terminar, responda em até 12 linhas: para cada item, `id`, categoria, licença, estrelas e data do último commit; depois as lacunas (o que não foi possível ler) e as sugestões de `projetos_alvo` aguardando confirmação. Confirme no disco que `data/repositorios.json` continua parseável e que o validador passou.
