# Decisões públicas de perfil

Data: 2026-12-31

Este documento registra decisões duráveis do posicionamento público. Ele não substitui as fontes canônicas de conteúdo e deve ser atualizado quando uma decisão aprovada mudar.

## Propósito

O repositório funciona como autoridade profissional e memória pública de trabalho. A narrativa apresenta sistemas observáveis, mensuráveis e preparados para que pessoas e agentes de IA possam entendê-los e modificá-los com segurança.

A tecnologia sustenta essa tese; métodos de instrumentação, experimentação, verificação e evolução de software vêm antes da lista de ferramentas.

## Identidade e idioma

- Headline: `Software Engineer · Agent-Ready Systems` (inglês nos dois idiomas).
- Site e PDF bilíngues: EN e PT, com tradução completa da UI e do conteúdo.
- Localização pública: `Brazil` (EN) / `Brasil` (PT).
- Datas EN verbatim: `Sep 2026 – Present` (Toptal) e `Apr 2024 – Aug 2026` (MachineMetrics). Datas PT aprovadas pelo Gui: `Set 2026 – Atual` e `Abr 2024 – Ago 2026`.
- Títulos de cargo em inglês nos dois idiomas.
- Decisões duráveis e documentação de processo: pt-BR.
- Os canais de contato existentes são preservados.
- URLs de demo aprovadas: `https://promptdesk.gflab.dev`, `https://app.argus.gflab.dev`, `https://app.concurseria.gflab.dev` (o DNS é tarefa operacional do Gui); repositórios inalterados, incluindo `Guilheeeeeeerme/quizzeira` para Concurseria.

## Experiência e evidências

- Toptal é apresentada como empregadora, com o título `Software Engineer · FDE & AI Systems` e o período `Sep 2026 – Present`.
- A forma de vínculo não é qualificada e clientes não públicos não são identificados.
- MachineMetrics usa exatamente o período `Apr 2024 – Aug 2026`; seu conteúdo aprovado permanece preservado.
- A cronologia deste reposicionamento não é expandida com outros empregadores.
- Resultados recentes de uploads, editor e avaliação de modelos permanecem qualitativos, sem métricas não confirmadas.
- Argus é descrito somente pelas capacidades públicas confirmadas: ingestão de câmeras, processamento VLM e interfaces para operadores. Capacidades não verificadas não devem ser inferidas.

## Leitura direta, navegação e temas

- Documento único de leitura direta: todo o conteúdo aprovado visível sem clique; nada colapsado por padrão.
- Navegação é auxiliar, nunca pedágio: sidebar-índice e TOC com scroll-spy, âncoras estáveis e busca ⌘K/Ctrl+K.
- Temas claro, escuro e do sistema (Notion neutral), com escolha persistida; idioma via `?lang=` compartilhável e persistido.
- Copy nova exige gate de aprovação pessoal do Gui antes de fixar validações/UI (copy-first). A aprovação de 2026-12-31 está registrada em `docs/superpowers/copy-review/2026-12-31-copy-approval.md`.

## Engineering Approach e competências

`docs/ENGINEERING_APPROACH.md` (EN) e `docs/ENGINEERING_APPROACH.pt-BR.md` (PT) são as narrativas públicas detalhadas canônicas, consumidas diretamente pelo site via import `?raw` + ReactMarkdown, sem copy duplicada em TypeScript. Os cinco pilares são:

1. Instrument before changing.
2. Make experimentation cheap and reversible.
3. Build harnesses, not just prompts.
4. Verify independently.
5. Make system knowledge durable and accessible.

Métodos lideram as competências. Referências a plugins e frameworks de workflow aparecem somente no documento detalhado, sem substituir arquitetura, verificação ou julgamento de engenharia.

## Fontes canônicas

| Arquivo | Responsabilidade |
| --- | --- |
| `src/data/resume.ts` | Agregador bilíngue `resumes: Record<Lang, Resume>` consumido pelo site e pelo PDF. |
| `src/data/resume.en.ts` | Dados factuais EN renderizados no site e no PDF. |
| `src/data/resume.pt.ts` | Dados factuais PT renderizados no site e no PDF. |
| `docs/ENGINEERING_APPROACH.md` | Narrativa detalhada canônica EN, consumida diretamente pelo site. |
| `docs/ENGINEERING_APPROACH.pt-BR.md` | Narrativa detalhada canônica PT, consumida diretamente pelo site. |
| `docs/PROFILE_DECISIONS.md` | Decisões duráveis e limites de divulgação. |
| `START_HERE.md` | Estado público atual, mapa das fontes e verificação. |
| `RESUME_CLARIFICATIONS.md` | Dúvidas factuais publicáveis ainda abertas. |
| `OUTSOURCING_PLATFORMS.md` | Referência pública de alto nível para as fontes canônicas. |
| `README.md` | Manutenção, desenvolvimento e responsabilidades das fontes. |

## Impressão e apresentação

- PDF formal independente (`PrintDocument`), uma coluna, idioma segue a UI, acionado pelo Export PDF (`window.print()`).
- Sem limite fixo de páginas: a paginação segue o conteúdo. Verificado em 2026-12-31: EN com 3 páginas e PT com 4 páginas, em A4 e US Letter.
- Todos os fatos aprovados entram no PDF: `extendedHighlights`, intercâmbio de Regina, summaries de projetos, Key Achievements e `mostAmazing`.
- `Engineering Approach` e o cromo de tela permanecem somente na versão web.
- Fatos não são removidos e a tipografia não é reduzida apenas para forçar páginas.

## Estado do release em 2026-12-31 (redesign knowledge base)

- As verificações locais passaram: conteúdo, lint, build, tela real (desktop/mobile × claro/escuro × EN/PT; leitura direta, scroll-spy, busca, drawer sem overflow a 375px) e PDFs reais em A4 e US Letter × EN/PT (completude dos fatos, cromo e Approach ocultos, sem overflow).
- O PDF Letter EN verificado está arquivado em `versions/guilherme-ferreira-resume-2026-12-31-knowledge-base.pdf`.
- A branch `knowledge-base-redesign` foi revisada por tarefa e em revisão independente da branch inteira (2 defeitos de navegação encontrados e corrigidos com testes), integrada a `main` em fast-forward (`992f2b6`) e publicada no GitHub Pages. O workflow `53069332586` concluiu com sucesso e o site ao vivo foi verificado em 2026-12-31 (título aprovado, bundle idêntico ao build validado, leitura direta completa EN/PT, busca, temas, mobile sem overflow).
- DNS de `app.argus.gflab.dev` e `app.concurseria.gflab.dev` permanece como tarefa operacional do Gui; até os registros existirem, os links de demo desses projetos não resolvem.
- O follow-up pré-existente de auditoria da toolchain de desenvolvimento permanece aberto: `npm audit` relatou vulnerabilidades em dependências de desenvolvimento. Avaliação e upgrades pertencem a uma tarefa separada; este release não altera essas dependências.

## Limites de divulgação e atuação

Não publicar contexto privado de emprego, nomes de clientes não públicos, disponibilidade, valores, situação de contas ou candidaturas, nem instruções operacionais para plataformas. O raciocínio privado usado para decidir omissões também fica fora deste repositório.

Esta documentação não autoriza alterações no LinkedIn ou em outros serviços externos.
