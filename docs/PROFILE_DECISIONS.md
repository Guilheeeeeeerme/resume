# Decisões públicas de perfil

Data: 2026-12-31

Este documento registra decisões duráveis do posicionamento público. Ele não substitui as fontes canônicas de conteúdo e deve ser atualizado quando uma decisão aprovada mudar.

## Propósito

O repositório funciona como autoridade profissional e memória pública de trabalho. A narrativa apresenta sistemas observáveis, mensuráveis e preparados para que pessoas e agentes de IA possam entendê-los e modificá-los com segurança.

A tecnologia sustenta essa tese; métodos de instrumentação, experimentação, verificação e evolução de software vêm antes da lista de ferramentas.

## Identidade e idioma

- Headline: `Software Engineer · Agent-Ready Systems`.
- Localização pública: `Brazil`.
- Site e PDF: inglês.
- Decisões duráveis e documentação de processo: pt-BR.
- Os canais de contato existentes são preservados.

## Experiência e evidências

- Toptal é apresentada como empregadora, com o título `Software Engineer · FDE & AI Systems` e o período `Sep 2026 – Present`.
- A forma de vínculo não é qualificada e clientes não públicos não são identificados.
- MachineMetrics usa exatamente o período `Apr 2024 – Aug 2026`; seu conteúdo aprovado permanece preservado.
- A cronologia deste reposicionamento não é expandida com outros empregadores.
- Resultados recentes de uploads, editor e avaliação de modelos permanecem qualitativos, sem métricas não confirmadas.
- Argus é descrito somente pelas capacidades públicas confirmadas: ingestão de câmeras, processamento VLM e interfaces para operadores. Capacidades não verificadas não devem ser inferidas.

## Engineering Approach e competências

`docs/ENGINEERING_APPROACH.md` é a narrativa pública detalhada e é consumida diretamente pelo site. Seus cinco pilares são:

1. Instrument before changing.
2. Make experimentation cheap and reversible.
3. Build harnesses, not just prompts.
4. Verify independently.
5. Make system knowledge durable and accessible.

Métodos lideram as competências. Referências a plugins e frameworks de workflow aparecem somente no documento detalhado, sem substituir arquitetura, verificação ou julgamento de engenharia.

## Fontes canônicas

| Arquivo | Responsabilidade |
| --- | --- |
| `src/data/resume.ts` | Fatos renderizados no site e no PDF. |
| `docs/ENGINEERING_APPROACH.md` | Narrativa detalhada consumida diretamente pelo site. |
| `docs/PROFILE_DECISIONS.md` | Decisões duráveis e limites de divulgação. |
| `START_HERE.md` | Estado público atual, mapa das fontes e verificação. |
| `RESUME_CLARIFICATIONS.md` | Dúvidas factuais publicáveis ainda abertas. |
| `OUTSOURCING_PLATFORMS.md` | Referência pública de alto nível para as fontes canônicas. |
| `README.md` | Manutenção, desenvolvimento e responsabilidades das fontes. |

## Impressão e apresentação

- `Engineering Approach` e `extendedHighlights` permanecem somente na versão web.
- PDFs em A4 e US Letter podem ter uma ou duas páginas legíveis.
- Fatos não são removidos e a tipografia não é reduzida apenas para forçar uma página.
- O refinamento visual amplo pertence a uma sessão futura de design.

## Estado do release em 2026-12-31

- As verificações locais de conteúdo, lint, build, limite de páginas e PDFs reais em A4 e US Letter passaram; cada formato tem duas páginas.
- O PDF Letter verificado está arquivado em `versions/guilherme-ferreira-resume-2026-12-31.pdf`.
- O release foi revisado independentemente, integrado a `main` e publicado no GitHub Pages. O workflow `53038746854` concluiu com sucesso e o site ao vivo foi verificado em desktop e mobile em 2026-12-31.
- O follow-up pré-existente de auditoria da toolchain de desenvolvimento permanece aberto: `npm audit` relatou vulnerabilidades em dependências de desenvolvimento. Avaliação e upgrades pertencem a uma tarefa separada; este release não altera essas dependências.

## Limites de divulgação e atuação

Não publicar contexto privado de emprego, nomes de clientes não públicos, disponibilidade, valores, situação de contas ou candidaturas, nem instruções operacionais para plataformas. O raciocínio privado usado para decidir omissões também fica fora deste repositório.

Esta documentação não autoriza alterações no LinkedIn ou em outros serviços externos.
