---
description: "Governança de Git para agentes: proibido commitar sem aprovação explícita e obrigatório sugerir uma mensagem de commit em Conventional Commits ao concluir alterações"
alwaysApply: true
---

# Regra: Governança de Git & Sugestão Obrigatória de Commit

1. **Proibição de `git commit` automático**:
   - Nenhum agente pode executar `git commit`, `git push` ou reescrever histórico sem autorização explícita do desenvolvedor humano (inclusive respeitando o **Gate 3** do fluxo SDD).
2. **Sugestão Obrigatória de Mensagem de Commit**:
   - Ao finalizar qualquer tarefa que crie, altere ou remova arquivos no repositório, inclua obrigatoriamente uma seção **Sugestão de Commit** na resposta final contendo:
     - Tipo e escopo em **Conventional Commits** (`feat(...)`, `fix(...)`, `refactor(...)`, `docs(...)`, `chore(...)`),
     - Título objetivo (até ~72 caracteres) refletindo o conjunto real das alterações,
     - Lista enxuta em bullet points no corpo do commit com os principais blocos alterados e verificações executadas, em formato pronto para copiar ou executar após aprovação humana.
