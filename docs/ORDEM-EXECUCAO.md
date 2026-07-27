# Acervo — ordem de execução

Quatro arquivos, três passos. Não pule a Fase 0.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `00-spec-mvp.md` | Spec do app. É o que você passa para o Claude Code construir. |
| `CLAUDE.md` | Instruções persistentes do projeto. Vai na raiz do repositório. |
| `schema.json` | Contrato dos dados. Vai em `data/schema.json`. |
| `prompt-analise-referencia.md` | Prompt de ingestão. Vira `.claude/commands/analisar.md`. |

## Passo 1 — Fase 0, provar o formato

```
mkdir acervo && cd acervo
# copie CLAUDE.md para a raiz, schema.json para data/, 00-spec-mvp.md para a raiz
```

No Claude Code:

```
Leia CLAUDE.md, 00-spec-mvp.md e data/schema.json.
Faça o scaffold do projeto Vite + React + TypeScript + Tailwind conforme a estrutura
descrita em CLAUDE.md. Não construa UI ainda.
Depois, escolha 5 screenshots de inbox/ e preencha as entradas na mão em data/acervo.json.
```

Leia as 5 entradas. Se algum campo do schema não estiver puxando informação útil, corte agora — ajustar o schema com 5 entradas custa minutos, com 80 custa uma tarde.

## Passo 2 — Fase 1, o app

```
Construa a Fase 1 de 00-spec-mvp.md: grade, filtro, busca, drawer de detalhe
e os três botões de cópia. Siga a direção visual da spec exatamente.
Ao terminar, verifique cada um dos 7 critérios de aceite contra o app rodando.
```

A partir daqui o sistema já é útil. Pare e use por uma semana antes de seguir.

## Passo 3 — Fase 2, a ingestão

```
Crie .claude/commands/analisar.md a partir de prompt-analise-referencia.md.
Rode em 3 imagens de inbox/ e me mostre o resultado antes de processar o resto.
```

## O que este sistema entrega

Cada referência devolve dois artefatos colável-e-usar: um prompt de imagem e um brief estético de 4 linhas (`brief-estetico.md`). O brief é o mesmo formato para tudo — o acervo só preenche três das quatro linhas automaticamente. A quarta, Intenção, é sua: ela depende do projeto de destino, não da referência.
