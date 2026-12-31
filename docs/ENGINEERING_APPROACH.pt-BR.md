# Abordagem de Engenharia

Desde 2025, meu foco é tornar aplicações observáveis e mensuráveis, para que pessoas e agentes de IA possam entendê-las e modificá-las com segurança. Uso forward deployment engineering para transformar problemas ambíguos em experimentos medidos e melhorias verificadas, construindo telemetria de produção, evals reproduzíveis, harnesses de agentes e workflows de entrega reversível ao redor de produtos existentes.

## Instrumentar antes de mudar

Comece pelo baseline: telemetria de produção, rastreamento de erros, sinais operacionais e métricas de domínio expõem o comportamento real. Transforme essas evidências em critérios de aceitação explícitos antes de mudar o código e, depois, compare o resultado com o baseline.

## Tornar a experimentação barata e reversível

Use ambientes de preview efêmeros e feature flags para isolar mudanças e controlar a exposição. Repita simulações representativas e compare variantes em condições equivalentes, para que cada experimento tenha um raio de impacto delimitado e um caminho claro de rollback.

## Construir harnesses, não apenas prompts

Dê aos agentes contexto do repositório, specs explícitas, skills reutilizáveis e ferramentas conectadas, em vez de depender de um único prompt. Testes, permissões delimitadas e guardrails human-in-the-loop restringem a execução; um setup repetível torna o workflow auditável e reutilizável.

## Verificar de forma independente

Use evals reproduzíveis e testes automatizados para exercitar o comportamento esperado e os modos de falha. Um revisor em contexto novo (fresh-context) examina o resultado de forma independente; a conclusão exige evidências, não uma narrativa plausível.

## Tornar o conhecimento do sistema durável e acessível

Registre decisões arquiteturais, runbooks operacionais e contexto do repositório onde futuros contribuidores e agentes possam recuperá-los. Uso o Obsidian para conectar ADRs e contexto de trabalho, e o Slack como interface técnica pela qual stakeholders podem consultar contexto, entender problemas e iniciar mudanças sem perder os controles de revisão e entrega.

## Referências de workflow

Essas referências de workflow apoiam os métodos acima; elas não substituem arquitetura, verificação ou julgamento de engenharia.

- **Elephant-Goldfish Model (EGM):** elaboração estruturada com contexto, seguida de revisão independente em contexto limpo.
- **Superpowers:** workflows compostos para brainstorming, planejamento, desenvolvimento orientado a testes (TDD), depuração sistemática, delegação a subagentes e verificação.
- **Matt Pocock Skills:** skills compostas para modelagem de domínio, ADRs, specs, tickets, TDD e revisão.
