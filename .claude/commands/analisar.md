# Análise de referência — prompt de ingestão

Converte um screenshot em uma entrada válida do acervo. Use como comando do Claude Code (`.claude/commands/analisar.md`) ou cole direto anexando a imagem.

---

## O prompt

```text
Você é um diretor de arte fazendo a curadoria de uma biblioteca de referências. Analise a imagem anexa e produza uma entrada do acervo.

Contexto: esta entrada vai alimentar um brief de design que dirige geração de UI por IA. Os campos precisam ser executáveis por um modelo, não descritivos para um humano. O teste é: colando o vocabulário e os guardrails desta entrada em outro modelo, ele consegue reproduzir a sensação sem ver a imagem?

Tarefa: produza um único objeto JSON conforme data/schema.json, pronto para ser anexado ao array em data/acervo.json.

Como preencher os campos que carregam o peso:

vocabulario — 5 a 8 termos concretos e verificáveis sobre o tratamento visual. Termo bom descreve uma decisão que alguém tomou: "fios de 1px como divisor", "salto extremo de escala tipográfica", "imagem sangrando na borda". Termo ruim descreve humor: "moderno", "limpo", "elegante", "sofisticado" — o modelo já tem um default para cada um desses, e é exatamente o default que estamos tentando evitar.

paleta — amostre os hex da própria imagem. Entre 2 e 6 cores, cada uma com o papel que ela cumpre na composição. Exatamente uma com papel "acento". Se a imagem é monocromática, diga isso e traga só os tons reais; não invente um acento que não existe.

tipografia — identificar fonte a partir de screenshot é palpite. Descreva a classe tipográfica e o que dá para medir (escala, pesos, tracking, caixa) e só arrisque um nome se as formas das letras forem distintivas o bastante. Marque confianca: "baixa" sem constrangimento — descrição honesta vale mais que nome errado, porque nome errado faz o próximo modelo perseguir a fonte errada.

assinatura — o único elemento pelo qual essa referência é lembrada. Se você não consegue nomear um, diga isso explicitamente no campo: a referência provavelmente é genérica e não merece entrar no acervo.

por_que_funciona — 3 a 5 bullets sobre o mecanismo, não sobre o gosto. Explique o que a decisão resolve: "a hierarquia vem do peso e não da cor, então sobrevive em monitor mal calibrado" funciona; "a tipografia ficou bonita" não.

guardrails — derive da própria imagem. "sempre" são as constantes sem as quais a sensação se perde; "nunca" são os movimentos que a destruiriam. Seja específico o suficiente para ser verificável: "nunca sombra difusa em texto sobre imagem" é um guardrail, "nunca exagerar" não é.

prompt_imagem — em inglês, autocontido, descritivo. Deve gerar um visual novo na mesma estética, útil como background ou hero. Descreva luz, superfície, composição e proporção. Não cite artista vivo, marca, produto ou obra específica; descreva o tratamento, não a fonte.

Saída: apenas o objeto JSON, sem cerca de markdown e sem comentário antes ou depois.
```

---

## Comando do Claude Code (`.claude/commands/analisar.md`)

```text
Processe os arquivos de imagem em inbox/, um por vez.

Para cada imagem:
1. Identifique quantos componentes distintos e reutilizáveis ela contém (hero, card-grid, formulário, dashboard etc.). Uma única tela de produto conta como um componente.
2. Se houver só um componente: analise a imagem inteira com o prompt de prompt-analise-referencia.md e gere uma entrada JSON.
3. Se houver múltiplos componentes: para cada um, defina a região de recorte e gere uma entrada JSON própria (categoria, vocabulário, guardrails e assinatura específicos daquele componente). Todas as entradas dessa imagem compartilham o mesmo `grupo_captura`. Não gere uma entrada extra de "página inteira" — a menos que a composição completa seja ela mesma a assinatura (ritmo entre seções, alternância de fundo), caso em que ela também entra, com categoria `landing-completa` e o mesmo `grupo_captura`.
4. vocabulario, guardrails e prompt_imagem são agnósticos a cor (ver CLAUDE.md) — descrevem o papel da cor, nunca o tom. Cor concreta só no campo paleta.
5. Valide cada entrada contra data/schema.json. Entrada inválida não entra — corrija e revalide.
6. Rode scripts/normalizar.mjs sobre o arquivo — com recorte quando for componente de uma imagem maior — gerando public/refs/<id>.webp por entrada.
7. Remova o arquivo bruto de inbox/ só depois que todas as entradas daquela imagem tiverem sido geradas.
8. Anexe cada entrada ao fim do array em data/acervo.json. Não reordene nem reescreva as entradas existentes.

Ao terminar, liste o que entrou: id, título, categoria, grupo_captura (quando houver), tamanho final do arquivo. Antes de reportar, confirme contra o disco que cada .webp listado existe, que nenhum passa de 400KB e que data/acervo.json continua parseável.
```

---

## Curadoria

Nem todo screenshot merece uma entrada. Antes de ingerir, aplique um filtro: se você não consegue nomear a `assinatura` da referência, ela não vai te ensinar vocabulário novo — ela só vai ocupar espaço na grade e diluir a busca. Um acervo de 40 referências que você consegue defender vale mais que 300 que você acumulou.

O sinal de que o acervo está funcionando não é o tamanho. É você começar a usar os termos de `vocabulario` espontaneamente ao pedir UI, sem abrir o app.
