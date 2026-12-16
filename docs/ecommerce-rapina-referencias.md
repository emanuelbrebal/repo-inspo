# E-commerce da RAPINA: referências e pesquisa de apoio

Levantado em 2026-12-16 a partir de prints da loja Specimen e de pesquisa na web. Só referência e análise: nada daqui é conteúdo copiado. Visual das telas: ver as 4 entradas do acervo com `grupo_captura` `loja-camisetas-categorias` e as de hero da Specimen (ids na seção "E-commerce de moda" de `design/README.md`).

O que não deu para confirmar está marcado como **lacuna**. Preços e taxas vêm de páginas de terceiros; confirme na página oficial antes de decidir.

## Decisões do Emanuel (16/12/2026)

- Vende por catálogo contínuo. Sem drops por enquanto.
- Fornecedor POD: priorizar quem tem API aberta.
- Gateway de pagamento: comparar antes de escolher.
- MVP além do básico (catálogo, carrinho, checkout, pedidos): lista de espera por e-mail e conta do cliente com rastreio. Fora do MVP: avaliações com foto e botão de brindes.

## O que aproveitar, por impacto

| Padrão | Por quê | Fonte |
|---|---|---|
| Frete e prazo por CEP na página do produto e no carrinho | O frete é a principal causa de abandono no Brasil; frete grátis a partir de valor mínimo ajuda no ticket | [Mercado Pago](https://www.mercadopago.com.br/blog/checkout-eficiente-reduzir-abandono-carrinho-loja) |
| Pix em destaque, com checkout transparente | Pix passa de 40% das transações em lojas pequenas e médias; desconto de 4% a 12% no Pix é comum | [Mercado Pago](https://www.mercadopago.com.br/blog/pix-e-cartao-no-checkout), [Mercado Pago](https://www.mercadopago.com.br/blog/pagamento-instantaneo-pix-no-checkout-como-funciona) |
| Botões de tamanho, tabela de medidas e foto em escala | 83% dos sites de moda dão informação de tamanho insuficiente; 28% dos sites desktop não usam botões para o tamanho | [Baymard](https://baymard.com/research-articles/collections/product-page) (só os títulos dos artigos; o texto completo é pago) |
| Galeria com miniaturas sinalizadas e zoom | Também listado pela Baymard (miniaturas ocultas, resolução e zoom insuficientes) | mesma página da Baymard |
| Prazo de produção, frete e lavagem visíveis por item | Reclamações recorrentes de clientes da Chico Rei: demora em peça sob encomenda, frete caro, encolhimento | [Pelando](https://www.pelando.com.br/d/3-camisetas-chico-rei-por-r-99-90-241d) (comentários de 2020, não é pesquisa) |
| Cartões de categoria com foto, título e uma linha de promessa | Padrão visto na Specimen; ver entrada `card-grid-categorias-foto-com-promessa` | prints |
| Admin com upload de estampa, edição em massa e status de pedido por webhook | A Uma Penca reformulou cadastro, checkout e edição em massa em 2026 | [Startups](https://startups.com.br/negocios/varejo/com-uma-penca-chico-rei-aposta-em-tech-e-cresce-no-b2b/) |

Escassez só honesta: sendo POD, o estoque é infinito. Se um dia houver janela de venda, ela é de tempo, nunca de unidade inventada.

## Fornecedores POD (API)

| Fornecedor | API e webhooks | Produção no Brasil | Preço em R$ |
|---|---|---|---|
| Printful | REST com spec OpenAPI; v2 em beta com webhooks de pedido e rastreio ([docs](https://developers.printful.com/docs/v2-beta/)) | Centros de fulfillment listados, incluindo Brasil ([Printful API](https://printful.com/api)); parcerias com fabricantes no Rio e em São Paulo ([Printful](https://www.printful.com/news/printful-localized-for-brazilian-market)) | **Lacuna**: não achei tabela em R$ |
| Gelato | Cotação gera um `promiseUid` e o pedido é criado com ele; tem webhooks e ambiente sandbox ([docs de pedido](https://developers.gelato.com/docs/orders/v2/create), [webhooks](https://developers.gelato.com/docs/webhooks), [recursos](https://www.gelato.com/au/features)) | Diz imprimir localmente no Brasil ([Gelato](https://www.gelato.com/au/print-on-demand/brazil)) | **Lacuna**: não achei tabela em R$ |
| Uma Penca (Chico Rei) | **Lacuna**: a matéria não informa API, taxas além do preço-base nem prazos | A plataforma cuida de manufatura, logística e envio; a matéria não informa parceiros de produção | Camiseta-base a R$ 47,90 ([Startups](https://startups.com.br/negocios/varejo/com-uma-penca-chico-rei-aposta-em-tech-e-cresce-no-b2b/)); um comparativo de terceiros diz que a plataforma fica com 18% do lucro de cada venda na loja deles ([Hackceleration](https://hackceleration.com/pt/labs/brasileiro/print-on-demand-brasil)), não confirmado na fonte oficial |
| Reserva INK e Montink | **Lacuna**: aparecem como apps para Nuvemshop e Shopify; não confirmei API para loja própria | Nacionais | **Lacuna** |

Próximo passo sugerido: pedir amostra de Printful e Gelato e ler a tabela de preços logada; consultar a Uma Penca sobre API.

## Gateways de pagamento (taxas públicas de terceiros)

| Gateway | Pix | Cartão de crédito à vista | Fonte |
|---|---|---|---|
| Mercado Pago | 0,99% | 4,98% na hora, 2,95% em 30 dias | [Hackceleration](https://hackceleration.com/pt/labs/melhor/gateway-de-pagamento-para-e-commerce), [iDinheiro](https://www.idinheiro.com.br/negocios/melhores-gateways-de-pagamento/) |
| Pagar.me | 1,19% | 4,39% em 15 dias; boleto R$ 3,49 | [iDinheiro](https://www.idinheiro.com.br/negocios/melhores-gateways-de-pagamento/) |
| Asaas | **Divergência**: R$ 0,99 por Pix (iDinheiro) contra R$ 1,99 por Pix ou boleto (consulta de 16/10/2026) | 1,99% + R$ 0,49 (iDinheiro) contra 2,99% + R$ 0,49 (consulta de 16/10/2026) | [iDinheiro](https://www.idinheiro.com.br/negocios/plataformas-pagamento-online/), [Quasa](https://quasa.io/pt/media/asaas-ou-iugu-tarifa-publicada-vence-ate-o-volume-pedir-proposta) |

**Lacunas**: Stripe Brasil não foi levantado; não confirmei se é preciso CNPJ para receber Pix em cada gateway; as taxas variam com prazo de recebimento e negociação.
