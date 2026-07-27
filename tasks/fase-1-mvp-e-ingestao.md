# Fase 1 (UI) + Fase 2 (ingestão) — MVP funcional

**Gate:** Livre
**Origem do plano:** pedido do usuário via `/aprimorar` → `/exec`, com escopo confirmado por 3 perguntas (ordem de ingestão, mapeamento pasta→campo, inclusão da Fase 1 nesta execução).
**Escopo desta execução:** ingerir as 14 imagens de `inbox/` (validando 3 antes do lote completo) e implementar a Fase 1 do MVP (`buildBriefing` real + UI: grade, filtro, busca, drawer, 3 botões de cópia, acento dinâmico).

## Checklist de execução

### Etapa 1 — Ingestão (Fase 2)
1. [ ] Processar 1 imagem de `inbox/dashboards/`, `inbox/landing-page/`, `inbox/listagens/` (3 no total): gerar entrada, validar contra `data/schema.json`, normalizar via `scripts/normalizar.mjs`, gravar em `public/refs/`, remover bruto de `inbox/`, anexar a `data/acervo.json`
2. [ ] Reportar as 3 entradas (id, título, categoria, tamanho do arquivo) antes de seguir
3. [ ] Processar as 11 imagens restantes do mesmo jeito
4. [ ] Confirmar `inbox/` vazio, nenhum `.webp` > 400KB, `data/acervo.json` parseável

### Etapa 2 — UI (Fase 1)
5. [ ] Implementar `buildBriefing(entry)` real em `src/lib/briefing.ts`
6. [ ] Grade de cards (thumbnail, título, chip de categoria)
7. [ ] Filtro por categoria + busca (título/vocabulário/tags) com atalho `/`
8. [ ] Drawer de detalhe (imagem, família estética + chips de vocabulário copiáveis, swatches de paleta com hex copiável, por_que_funciona, quando_usar/quando_evitar, 3 botões de cópia, fonte)
9. [ ] Navegação por teclado (`esc`, `↑`/`↓`, `enter`) e feedback "Copiado" 1,5s
10. [ ] Acento de UI derivado do hex `papel: "acento"` da entrada selecionada
11. [ ] Validar `npm run typecheck`, `npm run build`, `npm run dev` e os 7 critérios de aceite do MVP contra o app rodando

## Critérios de aceite

Ver `00-spec-mvp.md` seção "Critérios de aceite do MVP" (7 itens) + ingestão completa sem perda de qualidade de dados (sem invenção de hex/fonte).
