# Índice de design

Leia isto antes de criar qualquer design novo: tela, landing, portfólio, componente.

Os itens do GitHub têm ficha completa em `data/repositorios.json` (licença, último commit, o que aproveitar), identificada pelo `id`. Os itens fora do GitHub ficam só aqui. Nada neste acervo é código copiado: só a referência e a análise.

Verificado em 2026-12-02. Padrões de app mobile adicionados em 2026-12-11. Padrão ouro de front-end em 2026-12-16.

## Como usar

1. Comece pela seção **Padrões anti "cara de IA"** e decida a direção visual a partir do assunto do projeto, não de um template.
2. Escolha a base de componentes pela stack: Vue → shadcn-vue/Reka; React → shadcn/Radix; Blade → daisyUI/Flowbite.
3. No máximo um efeito de destaque por página (Magic UI, React Bits, Inspira). O resto da animação deve ser discreto.
4. Ao terminar, revise a tela com uma skill de auditoria (Impeccable `critique`, web-design-guidelines).

## Componentes e design systems

| Item | O que é / o que faz | Stack | Ficha |
|---|---|---|---|
| shadcn/ui | Componentes que você copia para o projeto; tema em CSS variables | React, Tailwind | `shadcn-ui-ui` |
| shadcn-vue | Porte do shadcn para Vue 3 sobre Reka UI | Vue, Tailwind | `unovue-shadcn-vue` |
| Radix Primitives | Comportamento acessível sem estilo; você veste | React | `radix-ui-primitives` |
| Reka UI | O "Radix" do Vue, base do shadcn-vue | Vue | `unovue-reka-ui` |
| Headless UI | Poucos componentes sem estilo, feitos para Tailwind | React, Vue | `tailwindlabs-headlessui` |
| Ark UI | Sem estilo, movido a máquina de estados, mesma API em vários frameworks | React, Vue | `chakra-ui-ark` |
| React Spectrum / React Aria | Design system da Adobe; hooks de acessibilidade e i18n | React | `adobe-react-spectrum` |
| Mantine | Biblioteca completa com hooks, formulários e datas para painéis | React | `mantinedev-mantine` |
| daisyUI | Classes de componente e temas sobre Tailwind, sem JS; serve em Blade | Tailwind | `saadeghi-daisyui` |
| Flowbite | Componentes Tailwind com JS leve, funcionam em HTML puro | Tailwind | `themesberg-flowbite` |
| coss ui (Origin UI) | Design system do Cal.com, muitas variações de cada componente | React, Tailwind | `origin-space-originui` |
| Magic UI | Efeitos animados para landing no esquema do shadcn | React, Motion | `magicuidesign-magicui` |
| Inspira UI | Efeitos de landing para Vue/Nuxt | Vue, Tailwind | `unovue-inspira-ui` |
| React Bits | Textos, fundos e efeitos animados (licença MIT + Commons Clause) | React | `davidhdev-react-bits` |
| Motion Primitives | Animações discretas de interface sobre Motion | React, Motion | `ibelick-motion-primitives` |

## Motion e animação

| Item | O que é / o que faz | Stack | Ficha |
|---|---|---|---|
| Motion | Animação declarativa; anima mudança de layout, saída e scroll | JS, React | `motiondivision-motion` |
| Motion for Vue | Versão oficial do Motion para Vue 3 | Vue | `motiondivision-motion-vue` |
| GSAP | Timelines e ScrollTrigger para sequências precisas | JS | `greensock-gsap` |
| Anime.js | Animação leve de CSS e SVG | JS | `juliangarnier-anime` |
| Lenis | Scroll suave que preserva o comportamento nativo | JS | `darkroomengineering-lenis` |
| AutoAnimate | Anima adição/remoção/reordenação de listas com uma linha | JS, Vue, React | `formkit-auto-animate` |
| Rive (runtime web) | Animações interativas com máquina de estados, feitas no editor do Rive | JS | `rive-app-rive-wasm` |

## Ícones e ilustração

| Item | O que é / o que faz | Ficha |
|---|---|---|
| Lucide | Ícones de traço uniforme, padrão do shadcn | `lucide-icons-lucide` |
| Tabler Icons | Milhares de ícones, outline e filled | `tabler-tabler-icons` |
| Phosphor | Seis pesos do mesmo ícone, inclusive duotone | `phosphor-icons-core` |
| Heroicons | Ícones do Tailwind em 24/20/16px | `tailwindlabs-heroicons` |
| Iconify | Um componente para 200 mil+ ícones de vários conjuntos | `iconify-iconify` |
| Boring Avatars | Avatares SVG abstratos gerados a partir do nome | `boringdesigners-boring-avatars` |

## Agentes e skills de design com IA

| Item | O que é / o que faz | Onde | Ficha |
|---|---|---|---|
| frontend-design (Anthropic) | Skill que ancora a direção visual no assunto do projeto | GitHub | `anthropics-skills` |
| Impeccable | Comandos de design para o agente + detector de tiques de AI slop | GitHub | `pbakaus-impeccable` |
| UI UX Pro Max | Skill com base de estilos, paletas e pares de fonte | GitHub | `nextlevelbuilder-ui-ux-pro-max-skill` |
| Refero skill | Obriga pesquisa de referências reais antes de desenhar | GitHub | `referodesign-refero-skill` |
| web-design-guidelines (Vercel) | Skill que audita UI contra 100+ regras | GitHub | `vercel-labs-agent-skills` |
| Stitch skills | Liga o Google Stitch a agentes de código via MCP | GitHub | `google-labs-code-stitch-skills` |
| Awesome DESIGN.md | DESIGN.md de sites reais para o agente seguir | GitHub | `voltagent-awesome-design-md` |
| v0 (Vercel) | Gera telas React + Tailwind + shadcn a partir de texto ou imagem | https://v0.app | — |
| Google Stitch | Gera telas a partir de texto/voz, extrai design system de uma URL, exporta DESIGN.md | https://stitch.withgoogle.com | — |
| Figma MCP | Lê e cria designs no Figma a partir do agente (já conectado ao Claude) | conector do Figma | — |

## Galerias de inspiração

| Item | O que é / o que faz | Link |
|---|---|---|
| Mobbin | Telas e fluxos reais de apps e sites, busca por padrão (checkout, onboarding) | https://mobbin.com |
| Refero | Telas, fluxos e estilos reais com busca por tipo de página e elemento | https://refero.design |
| Land-book | Landing pages completas, filtráveis por categoria e estilo | https://land-book.com |
| Godly | Sites curados em vídeo, bom para ver movimento e interação | https://godly.website (uma fonte diz que virou "Recent"; conferir) |
| Awwwards | Sites premiados, mais experimentais | https://www.awwwards.com |
| Uiverse | Elementos de UI pequenos (botões, loaders, toggles) da comunidade | https://uiverse.io (não conferido hoje) |

## Padrões anti "cara de IA"

| Item | O que é / o que faz | Link / ficha |
|---|---|---|
| Web Interface Guidelines (Vercel) | Lista de decisões de interação, animação e formulário que separam UI cuidada de genérica | `vercel-labs-web-interface-guidelines` |
| Laws of UX | Princípios de psicologia aplicados a interface, um por página | https://lawsofux.com (não conferido hoje) |
| Typewolf | Pares de fontes e sites reais usando cada fonte | https://www.typewolf.com |
| Fonts In Use | Arquivo de tipografia em projetos reais, por fonte e por setor | https://fontsinuse.com (não conferido hoje) |
| Realtime Colors | Testa paleta e fontes aplicadas numa página de verdade | https://www.realtimecolors.com |

### Como evitar cara de IA

Padrões reunidos do Impeccable, das Web Interface Guidelines e da skill frontend-design, nas minhas palavras:

- **Tiques a cortar:** a mesma fonte grotesca em tudo; gradiente roxo-azul; card dentro de card; texto cinza sobre fundo colorido; quadradinho com ícone em cima de cada título; botões em pílula por padrão.
- **Direção vem do assunto:** paleta, tipografia e forma saem do tema do projeto (ex.: o "bilhete" do Cravei! vem da rifa), não de um template.
- **Tipografia faz o trabalho:** um par de fontes com contraste real (display + texto), hierarquia por tamanho e peso, poucas cores.
- **Um destaque só:** um efeito forte por página; o resto da animação é funcional (mostra causa e efeito), anima só transform/opacity e respeita `prefers-reduced-motion`.
- **Acabamento invisível:** foco visível em tudo, alvo de toque ≥ 44px no celular, estados de carregando/vazio/erro desenhados, filtros e abas guardados na URL.
- **Pesquise antes de desenhar:** 3 a 5 referências reais (Mobbin, Refero, Land-book) com o que cada uma vai emprestar, em vez de pedir "um design moderno".
- **Revise com régua:** passe a tela por uma auditoria (Impeccable `critique`/`audit` ou web-design-guidelines) antes de dar como pronta.

## Padrões de app mobile (acervo)

Template de app e web responsiva mobile-first, tirado do app da Netflix para iOS (capturas de 2026-12-11). As fichas completas, com recorte, estão em `data/acervo.json` (tag `netflix-ios-2026`). Empreste a **estrutura**. Cor, fonte e raio vêm do projeto de destino.

| Padrão | Por que funciona | Web desktop | Nativo | Ficha |
|---|---|---|---|---|
| Tab bar flutuante com avatar como última aba | Navegação no polegar; o conteúdo rola por baixo | Vira header com links; o avatar abre o menu da conta | Tab bar do sistema | `navegacao-tab-bar-flutuante-pilula-avatar` |
| Header com título, 2 ações e chips que sangram pela borda | Filtro de primeiro nível sem sair da tela | Chips viram barra de filtros fixa | Segmented/chips | `navegacao-header-titulo-acoes-chips-filtro` |
| Hero em card com CTA duplo e fundo tingido pela arte | Uma ação óbvia; cada destaque parece uma capa | Card em 2 colunas (arte + texto) | Igual | `hero-card-poster-cta-duplo-fundo-tingido` |
| Trilhos horizontais com selo e último card cortado | Muito catálogo numa tela; o corte indica a rolagem | Setas no hover e snap | Lista horizontal | `card-grid-carrossel-pecas-selos-peek` |
| Ranking com numeral vazado atrás do card | A posição é lida antes do item | Igual, com mais itens visíveis | Igual | `card-grid-ranking-top10-numeral-vazado` |
| Sheet de conta com nome grande e menu em linhas | Confirma quem está logado; cada linha diz o que abre | Dropdown ou página de conta | Bottom sheet | `navegacao-sheet-conta-perfis-menu` |
| Configurações com chevron, toggle e link externo | O fim da linha diz o que o toque faz | Página de 1 coluna, máx. ~640px | Lista agrupada nativa | `formulario-configuracoes-lista-agrupada-toggle` |

Regras do template: alvo de toque ≥ 44px; a tab bar some no checkout; o conteúdo tem padding inferior do tamanho da barra + área segura; selos sempre com texto; trilhos operáveis por teclado; um hero por tela.

### Aplicação no RAPINA

Os tokens são os de `rapina-ecommerce/docs/04-DESIGN.md`: raio 0–2px, sem botão em pílula e sem selo de escassez. Por isso a cápsula da Netflix vira retângulo e o vermelho vira os acentos da marca.

| Padrão | Uso no RAPINA | Prioridade |
|---|---|---|
| Tab bar flutuante | Início · Coleção · Buscar · Conta (avatar ou iniciais). Barra retangular em `--ink`; a aba ativa é marcada por um bloco `--paper`. O carrinho fica no header | MVP (etapa 03) |
| Header + chips | Listagem: título da coleção + chips retangulares (Camisetas, Acessórios, Edição limitada), guardados na URL | MVP (etapa 06) |
| Hero em card | Abertura do Volume 001 na home (o destaque único da página). Primário "Ver coleção" em `--ink` e secundário contornado. Fundo tingido pela cor da peça, dentro da paleta | MVP (etapa 03) |
| Sheet de conta | Área do cliente no mobile: nome em Archivo expandida e as linhas Pedidos · Endereços · Trocas · Ajuda (WhatsApp) · Sair. A fileira de perfis não se aplica (não há multiperfil) | MVP (etapa 04) |
| Trilhos com selo | Acessórios e "as costas contam a história". Selos só "Novo" ou "Edição limitada nº 0xx". Rolagem manual, nunca automática | Depois |
| Ranking top 10 | "Mais vendidas da semana", só quando houver dado real de vendas | Depois (pós-lançamento) |
| Configurações | Preferências de notificação e privacidade (LGPD); toggle ligado em `--green` | Depois (etapas 15/18) |

Token que falta no RAPINA: uma superfície translúcida para a tab bar (proposta: `--ink` a ~92% + desfoque do fundo). Validar o contraste antes de adotar.

## E-commerce de moda (referências para a RAPINA)

Verificado em 2026-12-16. Prints da loja Specimen viraram entradas do acervo; a pesquisa de apoio (fornecedor POD, gateway, checkout) está em `docs/ecommerce-rapina-referencias.md`.

| Padrão | O que levar | Entrada do acervo |
|---|---|---|
| Hero de campanha com personagem em adesivo | Contorno claro grosso separa a arte da foto; título extralargo em duas linhas | `hero-campanha-sazonal-personagem-recortado` |
| Hero de produto com foto espelhada | Eixo central para título e botão só contornado; menu sobre a imagem | `hero-foto-espelhada-cta-contornado` |
| Cabeçalho com logo central e menu em faixa própria | Marca e ações numa linha, cinco categorias na outra, contador em cor de acento | `navegacao-logo-central-faixa-de-menu` |
| Grade 2x2 de categorias | Foto, título extralargo e uma linha de promessa por categoria | `card-grid-categorias-foto-com-promessa` |

**Lacunas dos prints**: a página de produto, o carrinho e o checkout da Specimen não apareceram; o botão flutuante com contador está nos prints, mas a regra dele não foi confirmada. Os cartões de produto (preço e botão "Comprar") só aparecem cortados no topo de um print e não viraram entrada.

Para a identidade da RAPINA ("VOE ALTO"), levar o mecanismo e não o visual: cor de destino, nome de coleção, personagem e texto saem do projeto, nunca da Specimen.

## Padrão ouro e kit de execução

Estudo de 2026-12-16 em `docs/estudo-padrao-ouro-2026-12.md`: sistemas da UNIQLO e da Nike, home da Insider, pesquisa da Baymard e o que levar de UI UX Pro Max, Impeccable e Web Interface Guidelines.

As regras viraram skills do **claude-kit** (`front-end`, `front-componentes`, `front-formularios`, `front-paginas`, `clareza`). Resumo:

1. A marca está na foto; a interface some.
2. Um CTA primário por viewport.
3. Plano, régua de 1 px no lugar de sombra.
4. Uma escala de raio, tipo e espaço; valor solto é bug.
5. Cor de destaque com um papel só; erro e promoção com token próprio.
6. Carregando, vazio e erro desenhados antes de dar como pronto.

Limpeza sugerida do acervo: `docs/relatorio-limpeza-2026-12-16.md`.

## Fora da lista

- `tremorlabs/tremor` (dashboards React): último commit em 2025-10-10, mais de um ano parado.
- `airbnb/lottie-web`: último commit em 2024-11-19, parado. Para ilustração animada, use Rive.
- `uiverse-io/galaxy`: o repositório está parado desde 2024-09-02; o site Uiverse segue ativo e está na lista de galerias.
