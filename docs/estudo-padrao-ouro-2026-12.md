# Estudo: padrão ouro de front-end (16/12/2026)

Base do claude-kit (skills `front-end`, `front-componentes`, `front-formularios`, `front-paginas`, `clareza`). Só referência e análise, nas minhas palavras. Prioridade a produtos em produção com muito usuário.

## 1. Sistemas de grandes varejistas

| | UNIQLO | Nike | Leitura para nós |
|---|---|---|---|
| Superfície | branco puro, sem sombra | branco; foto em cinza muito claro | a interface some; a foto vende |
| Botão primário | preto chapado, raio 0, 44 px | tinta escura, 48 px, pílula | um CTA cheio por viewport; o formato é da marca |
| Raio | 0 em tudo, exceto chips | 0 em cards; pílula só em CTA/chip | uma escala, sem exceção |
| Tipografia | 1 família, peso 400 | display só no hero + família de texto | hierarquia por tamanho, não por cor |
| Espaço | base 4 px | base 8 px | múltiplos fixos; seções com 2–3 valores |
| Cor de destaque | vermelho só no logo e no preço | vermelho só no preço de promoção | cor de destaque tem um papel só |
| Grade | 8 → 4 → 2 colunas | 3 → 2 → 1; filtro vira drawer | grade densa, filtro no mobile em sheet |

Fontes: [Nike DESIGN.md](https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/nike/DESIGN.md) · [UNIQLO DESIGN.md](https://www.shadcn.io/design/uniqlo/raw) (ambos extraídos dos sites; a página da UNIQLO tem contradições internas sobre o uso do vermelho).

## 2. Loja BR de camisetas com alto volume

[Insider Store](https://www.insiderstore.com.br/), home em 16/12/2026:
- **Pegar:** barra com 3 promessas (frete a partir de X, troca grátis, desconto no Pix); mais vendidos com abas por público; nota média com nº de avaliações no card; fotos de clientes com "comprar o look"; selos de terceiros no rodapé.
- **Evitar:** "Últimas peças" e contador de visualizações (pressão de escassez); dezenas de CTAs repetidos; preço ausente em parte dos cards.

## 3. Pesquisa de usabilidade

- PDP: seletor de tamanho em botões (57% erram); foto em pessoa (23% não têm); custo total com frete perto do botão (67% não mostram); troca acessível do conteúdo principal (44% não). [Baymard 2026](https://baymard.com/research-articles/current-state-ecommerce-product-page-ux)
- Vestuário: informação de tamanho suficiente (82% falham); subnota de caimento nas avaliações (24% não têm). [Baymard](https://baymard.com/research-articles/apparel-5-best-practices)
- Checkout: 8 campos bastam, média 11,3; visitante em destaque (62% não fazem); 18% abandonam por obrigação de conta. [Baymard](https://baymard.com/research-articles/current-state-of-checkout-ux)
- Formulários: uma coisa por página como ponto de partida. [GOV.UK](https://www.gov.uk/service-manual/design/form-structure)
- Carga cognitiva: eliminar a extrínseca (ruído, decifrar a tela); a intrínseca é do problema. [NN/g](https://www.nngroup.com/articles/minimize-cognitive-load/)

## 4. Skills de design com IA (o que levar)

| Skill | Levar | Deixar |
|---|---|---|
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT, ~160 mil ★) | checklist de pré-entrega; anti-padrões por tipo de produto; conferir em 375/768/1024/1440 | catálogo de 80 estilos e 194 paletas: escolher estilo de catálogo é o caminho mais curto para cara de template |
| [Impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0, ~118 mil ★) | separar comandos de direção, revisão e acabamento; detector de tiques de IA | 24 comandos é muito para o dia a dia |
| [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) (MIT) | regras de interação, formulário e performance verificáveis | — |
| [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) | formato de 9 seções para documentar o design de um projeto | — |

## 5. Regras que viraram skill

1. A marca está na foto; a interface some.
2. Um CTA primário por viewport.
3. Plano, régua de 1 px no lugar de sombra.
4. Uma escala de raio, tipo e espaço — valor solto é bug.
5. Cor de destaque com um papel só; estado (erro, promo) com token próprio.
6. Estados (carregando, vazio, erro) desenhados antes de dar como pronto.
7. Limites de clareza: 1 ação primária, frase ≤ 15 palavras, ≤ 7 opções sem busca, 1 selo por card.
