---
name: leis-de-usabilidade
description: Aplica leis e princípios de usabilidade e UX (Hick, Fitts, Jakob, Proximidade, Miller, Doherty, Von Restorff, Posição Serial, Pico e Fim, Zeigarnik, Prägnanz, Semelhança, Conectividade Uniforme, Tesler, Postel, Parkinson, Occam, Pareto, Gradiente de Meta) ao projetar e refatorar componentes do @astraplay/ds.
license: MIT
metadata:
  version: "2.1.0"
---

# Leis e Princípios de Usabilidade e UX (`@astraplay/ds`)

Sempre que criar, avaliar ou refatorar componentes, fluxos ou padrões visuais no `@astraplay/ds`, aplique estas **leis de usabilidade e UX**:

> **Uma boa interface faz o usuário pensar menos e agir com rapidez e confiança.**

---

## Leis e Princípios Fundamentais

1. **Lei de Hick**: *Menos opções, decisão mais rápida.* Reduzir alternativas visíveis ao essencial (3–4 opções primárias) e usar [`AstraSelect`](../../../src/components/AstraSelect.vue) com filtro reativo para listas maiores.
2. **Lei de Fitts**: *Botão importante grande e perto.* Alvos generosos (mínimo ~44px em mobile via [`AstraButton`](../../../src/components/AstraButton.vue)) e distância segura entre ações primárias e destrutivas (`ButtonVariant.DANGER`).
3. **Lei de Jakob**: *Funcione como os sistemas que o usuário conhece.* Preservar padrões consagrados em [`AstraPageHeader`](../../../src/components/AstraPageHeader.vue), [`AstraAppShell`](../../../src/components/AstraAppShell.vue), [`AstraDatePicker`](../../../src/components/AstraDatePicker.vue) e [`AstraConfirmDialog`](../../../src/components/AstraConfirmDialog.vue), com ícones `lucide-vue-next` e textos em *sentence case*.
4. **Lei da Proximidade**: *O que está perto vira grupo.* Rótulo e mensagem de erro colados ao campo (`gap-1.5`), irmãos com `gap-4` e seções separadas por `gap-6`/`gap-8`, agrupados dentro de [`AstraCard`](../../../src/components/AstraCard.vue).
5. **Lei de Miller**: *Sete itens por bloco, no máximo.* Agrupamento (*chunking*) em até 4–7 elementos via [`AstraTabNav`](../../../src/components/AstraTabNav.vue), [`AstraPanel`](../../../src/components/AstraPanel.vue) e [`AstraStepper`](../../../src/components/AstraStepper.vue).
6. **Limiar de Doherty**: *Responda em menos de 400ms.* Suporte nativo a `:loading`, `:disabled` e [`AstraSkeleton`](../../../src/components/AstraSkeleton.vue).
7. **Efeito Von Restorff**: *O item diferente é o lembrado.* Máximo uma ação primária de alto contraste por seção (`ButtonVariant.PRIMARY` / `ACCENT` / `AI`), preservando o minimalismo monocromático Liquid Glass.
8. **Efeito da Posição Serial**: *O primeiro e o último ficam na memória.* Itens principais no início/fim de menus e toolbars (`AstraAppShell`, `AstraPageHeader`).
9. **Regra do Pico e Fim**: *O usuário julga pelo melhor momento e pelo final.* Estados finais claros, [`AstraToastContainer`](../../../src/components/AstraToastContainer.vue) informativo e [`AstraStepSummaryCard`](../../../src/components/AstraStepSummaryCard.vue) conclusivo.
10. **Efeito Zeigarnik**: *Mostre o que ficou pela metade.* Indicadores de progresso e pendências visíveis ([`AstraProgress`](../../../src/components/AstraProgress.vue), [`AstraBadge`](../../../src/components/AstraBadge.vue), [`AstraWorkloadStrip`](../../../src/components/AstraWorkloadStrip.vue)).
11. **Lei de Prägnanz**: *O olho prefere a forma simples.* Superfícies Liquid Glass limpas, sem bordas duplas nem ruído visual.
12. **Lei da Semelhança**: *Parecido parece relacionado.* Mesma semântica de variante, forma e cor (`ButtonVariant`, `BadgeVariant`, `CardVariant`).
13. **Conectividade Uniforme**: *O que está ligado parece da mesma etapa.* Trilhas visuais contínuas em [`AstraStepper`](../../../src/components/AstraStepper.vue) e [`AstraProcessStatusMap`](../../../src/components/AstraProcessStatusMap.vue).
14. **Lei de Tesler**: *Complexidade não some, então absorva no componente.* Máscaras, normalização E.164/ISO e validação de calendário encapsuladas em [`AstraInput`](../../../src/components/AstraInput.vue) + [`inputMasks.ts`](../../../src/utils/inputMasks.ts).
15. **Lei de Postel**: *Aceite entradas variadas, entregue saídas limpas.* Tolerância a espaços, acentos e variações de digitação (`normalizeEmailInput`, `formatInternationalPhone`, `formatBrazilianDate`, filtro case-insensitive no `AstraSelect`).
16. **Lei de Parkinson**: *A tarefa se estica sem marcos visíveis.* Indicadores objetivos de etapa e progresso.
17. **Navalha de Occam**: *Entre duas soluções, fique com a simples.* API de props enxuta, defaults sensatos e zero etapas redundantes.
18. **Princípio de Pareto**: *80% do resultado vem de 20% das ações.* Priorizar ergonomia e visibilidade nas ações essenciais do componente.
19. **Gradiente de Meta**: *A motivação acelera perto da chegada.* [`AstraProgress`](../../../src/components/AstraProgress.vue), [`AstraSegmentedBar`](../../../src/components/AstraSegmentedBar.vue) e [`AstraStepper`](../../../src/components/AstraStepper.vue) com avanço explícito.

---

## Checklist Rápido para Componentes do DS
- [ ] A API de props e slots favorece o caso mais comum sem exigir configuração excessiva (Hick, Occam, Pareto)?
- [ ] Targets clicáveis atendem ergonomia mobile/desktop com estados `:loading` e `:disabled` claros (Fitts, Doherty)?
- [ ] Light & Dark Mode preservam hierarquia visual e uma única ação focal dominante (Prägnanz, Von Restorff, Semelhança)?
- [ ] Entradas de usuário têm normalização tolerante e formatação consistente de saída (Tesler, Postel)?
- [ ] Acessibilidade (`aria-*`, foco visível por teclado, contraste) e responsividade (`4 / 8 / 12` colunas) estão cobertas?
