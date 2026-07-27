# Brief Estético — prompt reutilizável

Template de 4 campos para dirigir qualquer geração de UI (Claude Code, Claude Design, v0, Cursor).
Origem: framework Aesthetic / Reference / Intent / Guardrails.

O objetivo do brief é gastar 4 linhas para eliminar o default do modelo. Sem ele, todo pedido de UI converge para os mesmos três looks: creme + serifa + terracota; preto + verde ácido; broadsheet com fios de 1px e zero border-radius.

---

## O prompt

```text
Você é o design lead deste projeto. Construa [ARTEFATO] seguindo o brief abaixo.

Estética: [FAMÍLIA] — [5 a 8 termos de vocabulário visual]
Referência: [arquivo anexo] — replique a sensação, não o conteúdo. Layout, texto e imagens são seus; o que se repete é o tratamento.
Intenção: este artefato precisa fazer [PÚBLICO] sentir [SENSAÇÃO], porque [DECISÃO QUE ELE PRECISA TOMAR].
Guardrails: sempre [CONSTANTES INEGOCIÁVEIS]. Nunca [BANIMENTOS].

Antes de escrever código, devolva em até 10 linhas: paleta com 4 a 6 hex nomeados, par tipográfico (display + corpo), o conceito de layout em uma frase, e qual é o elemento-assinatura — a única coisa pela qual essa tela vai ser lembrada. Depois construa seguindo esse plano.
```

---

## Como preencher cada campo

**Estética — família + vocabulário**
A família é o guarda-chuva (`editorial brutalista`, `swiss minimalista`, `neo-retrô terminal`, `soft organic`, `industrial técnico`, `maximalista impresso`). O vocabulário é o que faz o trabalho: 5 a 8 termos concretos e verificáveis, não adjetivos de humor.

- Serve: `grid assimétrico`, `tipografia display condensada`, `fios de 1px`, `alto contraste`, `sem sombras`, `numeração como estrutura`
- Não serve: `moderno`, `limpo`, `elegante`, `profissional` — o modelo já tem um default para cada um desses e é justamente o que você quer evitar

**Referência — screenshot**
Anexe a imagem e diga explicitamente que é para casar sensação, não conteúdo. Sem essa frase o modelo reproduz o layout literal da referência. Uma referência forte vale mais que três medianas; se usar mais de uma, diga o que puxar de cada.

**Intenção — o porquê**
A parte mais ignorada e a de maior retorno. Não é "deve ficar bonito"; é qual decisão o usuário precisa tomar naquela tela e que estado emocional facilita essa decisão. `Fazer um nutricionista sentir que a plataforma é séria o bastante para hospedar o curso dele, porque ele vai decidir pagar antes de ver o produto rodando.`

**Guardrails — constantes e banimentos**
Constantes: o que não muda entre telas (paleta da marca, fonte, raio de canto, densidade, contraste mínimo AA).
Banimentos: os defaults que você já cansou de ver. Seja específico — `nunca gradiente roxo`, `nunca ícone dentro de círculo colorido`, `nunca hero de número grande com rótulo pequeno`, `nunca Inter`.

---

## Exemplo preenchido — landing de e-book

```text
Você é o design lead deste projeto. Construa a landing page de vendas de um e-book seguindo o brief abaixo.

Estética: editorial impresso — grid de 12 colunas visível, tipografia display condensada, fios de 1px como divisores, numeração de seção como estrutura, alto contraste, zero sombra, imagens em recorte retangular duro
Referência: referencia-editorial.png — replique a sensação, não o conteúdo. Layout, texto e imagens são seus; o que se repete é o tratamento.
Intenção: este artefato precisa fazer um dev júnior sentir que o material foi escrito por alguém que já contratou gente, porque ele vai decidir pagar R$47 sem ver o sumário completo.
Guardrails: sempre Montserrat, paleta navy #0F2038 / azul #1B6CA8 / teal #17A398 / off-white #F2F4F3, contraste mínimo AA, uma única CTA repetida três vezes. Nunca gradiente, nunca card com sombra difusa, nunca ícone dentro de círculo colorido, nunca depoimento com foto redonda.

Antes de escrever código, devolva em até 10 linhas: paleta com 4 a 6 hex nomeados, par tipográfico (display + corpo), o conceito de layout em uma frase, e qual é o elemento-assinatura. Depois construa seguindo esse plano.
```

## Exemplo preenchido — tela interna de produto

```text
Você é o design lead deste projeto. Construa a tela de progresso do aluno dentro do curso seguindo o brief abaixo.

Estética: swiss funcional — hierarquia por peso e não por cor, espaçamento generoso, tabela como elemento principal, mono para números, uma única cor de acento, cantos de 4px
Referência: linear-progress.png — replique a sensação, não o conteúdo. Layout, texto e imagens são seus; o que se repete é o tratamento.
Intenção: este artefato precisa fazer o aluno sentir que falta pouco, porque ele vai decidir se abre a próxima aula hoje ou adia para o fim de semana.
Guardrails: sempre densidade alta o suficiente para caber 12 módulos sem rolagem em 1440px, sempre estado vazio com ação. Nunca barra de progresso circular, nunca confete ou animação de celebração, nunca badge de gamificação.

Antes de escrever código, devolva em até 10 linhas: paleta com 4 a 6 hex nomeados, par tipográfico (display + corpo), o conceito de layout em uma frase, e qual é o elemento-assinatura. Depois construa seguindo esse plano.
```

---

## Banco de famílias estéticas

Ponto de partida quando você não sabe nomear o que está vendo. Cada família vem com termos que costumam andar juntos.

| Família | Vocabulário típico |
|---|---|
| Swiss / internacional | grid rígido, Helvetica-like, hierarquia por peso, muito branco, alinhamento à esquerda, sem ornamento |
| Editorial impresso | display condensada, fios de 1px, colunas, numeração de seção, drop cap, recorte duro |
| Brutalista web | bordas grossas, cor chapada, sem raio, tipografia de sistema, layout deliberadamente desconfortável |
| Neo-retrô terminal | mono em tudo, verde/âmbar sobre escuro, scanline, cursor piscante, ASCII |
| Soft organic | raios grandes, gradientes suaves, formas blob, paleta dessaturada, sombra difusa longa |
| Industrial técnico | linhas de cota, blueprint, rótulos em caixa alta espaçada, monospace para dados, grid visível |
| Maximalista impresso | sobreposição, tipografia em escalas extremas, textura de papel, colagem, cor saturada |
| Glass / spatial | superfícies translúcidas, blur de fundo, profundidade por camada, borda de 1px luminosa |
| Vaual / render | render 3D fotorreal, iluminação volumétrica, paisagem gerada, tipografia mínima sobreposta |

---

## Regras de uso

1. Um brief por artefato. Brief de landing não serve para tela interna — a intenção muda.
2. Se o resultado ficou genérico, o campo fraco quase sempre é Estética (vocabulário abstrato demais) ou Intenção (vazia).
3. Guardrails crescem com o tempo. Toda vez que você rejeitar um output, transforme o motivo em um banimento e guarde no brief da próxima.
4. Referência sem a frase "sensação, não conteúdo" vira cópia. Não corte essa linha.
