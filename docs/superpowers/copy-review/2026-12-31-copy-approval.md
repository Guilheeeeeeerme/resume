# Copy bilíngue para aprovação — knowledge-base resume (2026-12-31)

**Status:** APROVADO PELO GUI em 2026-12-31 (Task 1, Step 2 — gate copy-first cumprido; seguir para Steps 3–6).
**Escopo deste documento:** Step 1 apenas. Nenhum arquivo de dados, validador ou UI foi alterado nesta etapa. Aprovação registrada no §11; este documento foi commitado na Task 1.

Fontes: `src/data/resume.ts` (conteúdo factual atual), spec `docs/superpowers/specs/2026-12-31-knowledge-base-redesign-design.md` (§§7.4–7.5, Global Constraints), `docs/ENGINEERING_APPROACH.md` (canônico EN, inalterado).

Regras aplicadas: zero perda de informação; fatos, cronologia, nomes, URLs e limites de divulgação imutáveis; resultados recentes qualitativos (sem números novos); cliente não identificado; sem contexto privado de empregador; headline e títulos de cargo em inglês nos dois idiomas; datas/localização traduzidos só no PT; plugins/frameworks de workflow (EGM, Superpowers, Matt Pocock Skills) somente no documento Approach.

---

## 0. Decisões de redação que o Gui deve olhar com atenção

1. **URLs de demo (mudança obrigada pelas Global Constraints):** o `resume.ts` atual ainda usa `app.argus.ferredemo.dev` e `app.concurseria.ferredemo.dev`. A copy nova usa o padrão aprovado `https://app.argus.gflab.dev` e `https://app.concurseria.gflab.dev` (spec §11: DNS é tarefa operacional do Gui; `promptdesk.gflab.dev` já responde). Repositórios inalterados, incluindo `Guilheeeeeeerme/quizzeira` para Concurseria.
2. **Estilo da reescrita EN:** frases mais curtas e diretas, voz ativa, sem marketing. A maioria dos bullets muda pouco (pontuação, conectivos, ordem); nenhum fato, capacidade ou nuance foi removido. Campos já claros foram mantidos verbatim e estão marcados como **(inalterado)**.
3. **Termos técnicos em PT:** mantidos em inglês como vocabulário técnico pinável: `evals`, `harnesses`, `skills`, `workflow(s)`, `feature flags`, `previews efêmeros` (híbrido), `rollback`, `baseline`, `guardrails`, `human-in-the-loop`, `fresh-context`, `worktrees`, `subagentes` (híbrido), `forward deployment engineering`, `Spec-Driven Development`, `TDD`, `OnPush`, `memoizado` (híbrido), `tenancy`, `MFEs`, `POS`, `staging`, `deploy`, `utility`. Nomes de empresas, produtos, universidades e URLs não se traduzem.
4. **Seis palavras-chave de capacidade (PT) propostas para pinagem na validação:**
   - PromptDesk: `bounded context`, `screened outputs`, `health-checked` — **mantidas em inglês** no PT (vocabulário técnico; tradução livre arriscaria drift).
   - Argus: `camera ingestion` → **`ingestão de câmeras`**; `VLM` mantido.
   - Concurseria: **`Eval publish gate`** mantido em inglês (nome da capacidade).
5. **Títulos dos Key Achievements:** mantidos verbatim em EN; traduzidos em PT (são copy, não títulos de cargo). Nomes de empresas dentro deles permanecem inalterados.
6. **Acrônimos expandidos para leitura humana (sem perda):** `WFW` → `Waiting For Work (WFW)` no Key Achievement da MachineMetrics; `SDD` → `spec-driven development` no bullet da MachineMetrics. As formas completas já existiam no conteúdo atual.
7. **Título do documento PT do Approach:** proposto `# Abordagem de Engenharia` (o nome da seção na UI PT acompanharia). Se o Gui preferir manter `Engineering Approach` em inglês também no PT, é troca de uma linha — sinalizar no gate.
8. **Regina:** o intercâmbio deixa de ser `screenOnly` (decisão já aprovada na spec §8); entra em tela e PDF nos dois idiomas. O campo `screenOnly` permanece opcional no tipo.
9. **`skillsKeywords` e `meta`:** propostos ao final (§9). Keywords SEO mantidas como string única em EN nos dois arquivos (são majoritariamente nomes de tecnologia); `meta.description` ganha versão PT. Sinalizar se preferir keywords traduzidas.
10. **Tom:** sem crítica a equipes/empregadores, sem linguagem de disponibilidade ou busca de emprego, sem contexto privado. "jank reads as lost floor trust" foi preservado como nuance (traduzido, não removido).

---

## 1. Identidade, contato e localização

| Campo | Atual (EN) | Novo EN | PT |
| --- | --- | --- | --- |
| name | Guilherme Ferreira | Guilherme Ferreira (inalterado) | Guilherme Ferreira |
| headline | Software Engineer · Agent-Ready Systems | **inalterado** (pinado nos dois idiomas) | Software Engineer · Agent-Ready Systems |
| location | Brazil | Brazil (inalterado) | **Brasil** |
| phone | +55 35 98869-5696 · `tel:+5535988695696` | inalterado | inalterado |
| email | guilhermesin2011@gmail.com · `mailto:guilhermesin2011@gmail.com` | inalterado | inalterado |
| LinkedIn | linkedin.com/in/guilheeeeeeerme · `https://www.linkedin.com/in/guilheeeeeeerme/` | inalterado | inalterado |
| GitHub | github.com/Guilheeeeeeerme · `https://github.com/Guilheeeeeeerme` | inalterado | inalterado |
| contact (linha) | Brazil, telefone, e-mail, LinkedIn (com printLabel), GitHub | inalterado | primeiro chip vira `Brasil`; demais inalterados |

Títulos de cargo (inglês nos dois idiomas, verbatim):
`Software Engineer · FDE & AI Systems` · `Full Stack Software Engineer` · `Software Engineer / Consultant` · `Full Stack Software Engineer / Technical Lead` (B2ML e RZX) · `Software Developer Intern`.

---

## 2. Summary

**Old EN:**
> Software engineer with 10+ years building distributed systems across manufacturing, financial services, and real-time operations. Since 2025, I have focused on making applications observable and measurable so humans and AI agents can understand and change them safely. I build production telemetry, reproducible evals, agent harnesses, and reversible delivery workflows around existing products, using forward deployment engineering to turn ambiguous problems into measured experiments and verified improvements.

**New EN:**
> Software engineer with 10+ years building distributed systems for manufacturing, financial services, and real-time operations. Since 2025, my focus is making applications observable and measurable, so both humans and AI agents can understand them and change them safely. Around existing products, I build production telemetry, reproducible evals, agent harnesses, and reversible delivery workflows. I use forward deployment engineering to turn ambiguous problems into measured experiments and verified improvements.

**PT:**
> Engenheiro de software com mais de 10 anos construindo sistemas distribuídos para manufatura, serviços financeiros e operações em tempo real. Desde 2025, meu foco é tornar aplicações observáveis e mensuráveis, para que pessoas e agentes de IA possam entendê-las e modificá-las com segurança. Ao redor de produtos existentes, construo telemetria de produção, evals reproduzíveis, harnesses de agentes e workflows de entrega reversível. Uso forward deployment engineering para transformar problemas ambíguos em experimentos medidos e melhorias verificadas.

Fatos preservados: 10+ anos; sistemas distribuídos; manufatura/serviços financeiros/operações em tempo real; desde 2025; observável + mensurável; humanos e agentes de IA entendem/mudam com segurança; telemetria de produção, evals reproduzíveis, harnesses de agentes, workflows de entrega reversível; ao redor de produtos existentes; forward deployment engineering; problemas ambíguos → experimentos medidos + melhorias verificadas.

---

## 3. Most amazing

**Old EN:**
> At Toptal, built observability and experimentation workflows around a production AI product — connecting product telemetry, error tracking, operational metrics, ephemeral previews, and feature flags so browser performance, upload reliability, and model quality could be improved through measured experiments.

**New EN:**
> At Toptal, I built observability and experimentation workflows around a production AI product. Product telemetry, error tracking, operational metrics, ephemeral previews, and feature flags work together, so browser performance, upload reliability, and model quality improve through measured experiments.

**PT:**
> Na Toptal, construí workflows de observabilidade e experimentação ao redor de um produto de IA em produção. Telemetria de produto, rastreamento de erros, métricas operacionais, previews efêmeros e feature flags trabalham juntos, para que performance no navegador, confiabilidade de uploads e qualidade dos modelos melhorem por meio de experimentos medidos.

Resultados permanecem qualitativos (sem números). Cliente não identificado.

---

## 4. Key Achievements

### 4.1 Agent-ready product engineering — Toptal

- **Título EN:** `Agent-ready product engineering — Toptal` (inalterado)
- **Título PT:** `Engenharia de produto agent-ready — Toptal`

**Old EN description:**
> Connected product telemetry, evals, ephemeral previews, and agent workflows to improve uploads and a heavy browser editor while comparing multi-model quality through controlled experiments.

**New EN description:** (inalterado — já claro e direto)
> Connected product telemetry, evals, ephemeral previews, and agent workflows to improve uploads and a heavy browser editor while comparing multi-model quality through controlled experiments.

**PT:**
> Conectei telemetria de produto, evals, previews efêmeros e workflows de agentes para melhorar uploads e um editor pesado no navegador, enquanto comparava a qualidade multi-modelo por meio de experimentos controlados.

### 4.2 MachineMetrics MES — critical shop-floor product

- **Título EN:** `MachineMetrics MES — critical shop-floor product` (inalterado)
- **Título PT:** `MES da MachineMetrics — produto crítico de chão de fábrica`

**Old EN description:**
> Always-on MES on IoT + ERP: WFW, palletized machines, FAI, labor, scheduling — live UIs that cannot stall mid-shift under bursty machine data.

**New EN description:**
> Always-on MES on an IoT + ERP platform: Waiting For Work (WFW), palletized machines, FAI, labor, and scheduling — live UIs that cannot stall mid-shift under bursty machine data.

**PT:**
> MES sempre ativo sobre uma plataforma IoT + ERP: Waiting For Work (WFW), máquinas paletizadas, FAI, mão de obra e agendamento — UIs ao vivo que não podem travar no meio do turno sob rajadas de dados das máquinas.

### 4.3 Offshore oil & gas platform (RZX → Cognittiv)

- **Título EN:** `Offshore oil & gas platform (RZX → Cognittiv)` (inalterado)
- **Título PT:** `Plataforma offshore de óleo e gás (RZX → Cognittiv)`

**Old EN description:**
> Built the core industrial platform end to end; selected for offshore deployment, later expanded as Cognittiv, still running in production.

**New EN description:**
> Built the core industrial platform end to end. It was selected for offshore deployment, later expanded as Cognittiv, and still runs in production.

**PT:**
> Construí a plataforma industrial central de ponta a ponta. Foi selecionada para deployment offshore, depois expandida como Cognittiv, e ainda roda em produção.

---

## 5. Experience — 6 experiências completas

### 5.1 Toptal

- **company:** Toptal (inalterado) · **title:** `Software Engineer · FDE & AI Systems` (inglês nos dois idiomas)
- **dates EN:** `Sep 2026 – Present` (verbatim) · **dates PT:** `Set 2026 – Atual`

**printHighlights — Old EN:**
1. Built product-wide observability across telemetry, error tracking, and operational metrics to establish baselines and acceptance criteria before behavior changes.
2. Improved desktop and mobile upload reliability through instrumentation and repeated Android staging simulations, using observed failures to guide each change.
3. Measured and optimized a heavy browser editor across representative project sizes, connecting browser performance signals to focused rendering and loading improvements.
4. Ran Gemini/OpenRouter batch comparisons of model quality and cost, using repeatable evaluation inputs to guide model selection.
5. Delivered controlled experiments through ephemeral previews, feature flags, and spec-driven agent workflows, keeping changes reviewable and reversible.

**printHighlights — New EN:**
1. Built product-wide observability — telemetry, error tracking, and operational metrics — to establish baselines and acceptance criteria before any behavior change.
2. Improved upload reliability on desktop and mobile through instrumentation and repeated Android staging simulations, letting observed failures guide each change.
3. Measured and optimized a heavy browser editor across representative project sizes, turning browser performance signals into focused rendering and loading improvements.
4. Ran Gemini/OpenRouter batch comparisons of model quality and cost, with repeatable evaluation inputs guiding model selection.
5. Delivered controlled experiments through ephemeral previews, feature flags, and spec-driven agent workflows, so every change stays reviewable and reversible.

**printHighlights — PT:**
1. Construí observabilidade em todo o produto — telemetria, rastreamento de erros e métricas operacionais — para estabelecer baselines e critérios de aceitação antes de qualquer mudança de comportamento.
2. Melhorei a confiabilidade de uploads em desktop e mobile por meio de instrumentação e simulações repetidas em staging Android, deixando que as falhas observadas guiassem cada mudança.
3. Medi e otimizei um editor pesado no navegador em tamanhos representativos de projeto, transformando sinais de performance do navegador em melhorias focadas de renderização e carregamento.
4. Executei comparações em lote via Gemini/OpenRouter de qualidade e custo dos modelos, com inputs de avaliação repetíveis guiando a seleção de modelos.
5. Entreguei experimentos controlados por meio de previews efêmeros, feature flags e workflows de agentes orientados a specs, mantendo cada mudança revisável e reversível.

**extendedHighlights — Old EN:**
1. Maintained durable context, reusable agent skills, independent fresh-context review, and evidence captured with each change so implementation decisions remained auditable and repeatable.

**extendedHighlights — New EN:**
1. Kept durable context, reusable agent skills, and independent fresh-context review; evidence captured with each change made implementation decisions auditable and repeatable.

**extendedHighlights — PT:**
1. Mantive contexto durável, skills reutilizáveis de agentes e revisão independente em contexto novo (fresh-context); evidências capturadas a cada mudança tornaram as decisões de implementação auditáveis e repetíveis.

**technologies:** React, Node.js, TypeScript, Supabase, Trigger.dev, Amazon SQS, PostHog, Sentry, Grafana, Datadog, Gemini, OpenRouter (inalterado nos dois idiomas).

### 5.2 MachineMetrics

- **company:** MachineMetrics (inalterado) · **title:** `Full Stack Software Engineer` (inglês nos dois idiomas)
- **dates EN:** `Apr 2024 – Aug 2026` (verbatim) · **dates PT:** `Abr 2024 – Ago 2026`

**printHighlights — Old EN:**
1. Delivered React MES for CNC operators on a high-volume IoT + ERP platform — features that map how shops schedule, execute, and recover work mid-shift.
2. Shipped Waiting For Work, palletized machines, FAI, labor reporting, part counting, scheduling, and ETTC across ERP-driven, labor-based, and legacy production models.
3. Hardened 24/7 shop-floor UIs with WebSockets, web workers, Redux-style state, and microservice middleware isolating telemetry ingest from domain rules and presentation.
4. Kept live grids usable under bursty machine events via list virtualization and memoized selective re-renders — avoiding full-tree refreshes on every update.
5. Owned APIs, migrations, and production incidents end to end; drove SDD with agent orchestration so product intent stayed explicit under manufacturing constraints.
6. Bridged ERP intent and machine reality so idle time, pallet queues, first-article checks, and labor stayed coherent for operators mid-shift.

**printHighlights — New EN:**
1. Delivered a React MES for CNC operators on a high-volume IoT + ERP platform, with features that map how shops schedule, execute, and recover work mid-shift.
2. Shipped Waiting For Work, palletized machines, FAI, labor reporting, part counting, scheduling, and ETTC across ERP-driven, labor-based, and legacy production models. (inalterado)
3. Hardened 24/7 shop-floor UIs with WebSockets, web workers, Redux-style state, and microservice middleware that isolates telemetry ingest from domain rules and presentation.
4. Kept live grids usable under bursty machine events with list virtualization and memoized selective re-renders, avoiding full-tree refreshes on every update.
5. Owned APIs, migrations, and production incidents end to end, and drove spec-driven development with agent orchestration so product intent stayed explicit under manufacturing constraints.
6. Bridged ERP intent and machine reality, keeping idle time, pallet queues, first-article checks, and labor coherent for operators mid-shift.

**printHighlights — PT:**
1. Entreguei um MES em React para operadores CNC sobre uma plataforma IoT + ERP de alto volume, com funcionalidades que mapeiam como as fábricas agendam, executam e recuperam trabalho no meio do turno.
2. Entreguei Waiting For Work, máquinas paletizadas, FAI, apontamento de mão de obra, contagem de peças, agendamento e ETTC nos modelos de produção orientados a ERP, baseados em mão de obra e legados.
3. Reforcei UIs de chão de fábrica 24/7 com WebSockets, web workers, estado estilo Redux e middleware de microsserviços isolando a ingestão de telemetria das regras de domínio e da apresentação.
4. Mantive grids ao vivo utilizáveis sob rajadas de eventos das máquinas com virtualização de listas e re-renderizações seletivas memoizadas, evitando refreshes da árvore inteira a cada atualização.
5. Fui responsável de ponta a ponta por APIs, migrações e incidentes de produção, e conduzi desenvolvimento orientado a specs com orquestração de agentes para manter a intenção do produto explícita sob restrições de manufatura.
6. Conectei a intenção do ERP à realidade das máquinas, mantendo tempo ocioso, filas de paletes, verificações de primeira peça e mão de obra coerentes para os operadores no meio do turno.

**extendedHighlights — Old EN:**
1. Delivery depth: PRDs and specs drive parallel worktrees and subagent review so event flows, migrations, and failure modes land before code volume grows.

**extendedHighlights — New EN:**
1. PRDs and specs drive parallel worktrees and subagent review, so event flows, migrations, and failure modes are settled before code volume grows.

**extendedHighlights — PT:**
1. PRDs e specs conduzem worktrees paralelos e revisão por subagentes, para que fluxos de eventos, migrações e modos de falha estejam definidos antes de o volume de código crescer.

**technologies:** React, Node.js, TypeScript, WebSockets, Workers, MySQL, Redis, NATS, Hasura, GraphQL (inalterado nos dois idiomas).

### 5.3 Creed Interactive · Mariner

- **company:** Creed Interactive · Mariner (inalterado) · **title:** `Software Engineer / Consultant` (inglês nos dois idiomas)
- **dates EN:** `Jul 2021 – Apr 2024` · **dates PT:** `Jul 2021 – Abr 2024`

**printHighlights — Old EN:**
1. At Mariner, optimized always-on Angular shop-floor apps so continuous industrial telemetry did not freeze operator screens during peak load.
2. Cut render storms with CDK-style virtual scrolling, OnPush change detection, WebSockets, workers, and NgRx — middleware kept ingest pipelines out of the UI process.
3. At Creed, led Keycloak SSO migration and a super-app navigation layer so multiple Angular/React MFEs shared one identity boundary without breaking product switching.
4. Delivered NestJS services and Dockerized platform pieces with inventory, logistics, and operations stakeholders who needed stable day-to-day industrial tooling.
5. Treated shop-floor latency as a production risk — jank reads as lost floor trust; SSO and MFE tenancy had to agree for suites to feel unified.

**printHighlights — New EN:**
1. At Mariner, optimized always-on Angular shop-floor apps so continuous industrial telemetry never froze operator screens during peak load.
2. Cut render storms with CDK-style virtual scrolling, OnPush change detection, WebSockets, workers, and NgRx; middleware kept ingest pipelines out of the UI process.
3. At Creed, led the Keycloak SSO migration and a super-app navigation layer, letting multiple Angular/React MFEs share one identity boundary without breaking product switching.
4. Delivered NestJS services and Dockerized platform components with inventory, logistics, and operations stakeholders who needed stable day-to-day industrial tooling.
5. Treated shop-floor latency as a production risk: jank reads as lost floor trust, and SSO and MFE tenancy had to agree for the suite to feel unified.

**printHighlights — PT:**
1. Na Mariner, otimizei apps Angular de chão de fábrica sempre ativos para que a telemetria industrial contínua não congelasse as telas dos operadores em picos de carga.
2. Reduzi tempestades de renderização com virtual scrolling estilo CDK, change detection OnPush, WebSockets, workers e NgRx; o middleware manteve os pipelines de ingestão fora do processo da UI.
3. Na Creed, liderei a migração de SSO para Keycloak e uma camada de navegação super-app, para que múltiplos MFEs Angular/React compartilhassem uma única fronteira de identidade sem quebrar a troca entre produtos.
4. Entreguei serviços NestJS e componentes de plataforma dockerizados com stakeholders de estoque, logística e operações que precisavam de ferramental industrial estável no dia a dia.
5. Tratei latência no chão de fábrica como risco de produção: travamentos são lidos como perda de confiança do chão de fábrica, e SSO e tenancy dos MFEs precisavam concordar para a suíte parecer unificada.

**extendedHighlights — Old EN:**
1. Creed tenure Nov 2022 – Apr 2024; Mariner Jul 2021 – Nov 2022 — consecutive industrial/enterprise delivery.

**extendedHighlights — New EN:**
1. Creed tenure Nov 2022 – Apr 2024; Mariner Jul 2021 – Nov 2022 — consecutive industrial and enterprise delivery.

**extendedHighlights — PT:**
1. Período na Creed: Nov 2022 – Abr 2024; na Mariner: Jul 2021 – Nov 2022 — entrega industrial e enterprise consecutiva.

**technologies:** Angular, React, NgRx, WebSockets, Workers, NestJS, Keycloak, Docker, Azure (inalterado nos dois idiomas).

### 5.4 B2ML Sistemas

- **company:** B2ML Sistemas (inalterado) · **title:** `Full Stack Software Engineer / Technical Lead` (inglês nos dois idiomas)
- **dates EN:** `Jan 2019 – Jul 2021` · **dates PT:** `Jan 2019 – Jul 2021`

**printHighlights — Old EN:**
1. Led a banking microservices platform that linked dozens of transit recharge providers while satisfying financial compliance and audit expectations.
2. Homologated a POS from scratch and integrated banking/payment partners under pandemic deadline pressure without relaxing security gates.
3. Mentored engineers and turned customer payment workflows into shippable C#/.NET and Angular releases with clear ownership boundaries.
4. Treated provider outages, POS homologation, and banking rules as the product itself — not side chores around the API.

**printHighlights — New EN:**
1. Led a banking microservices platform linking dozens of transit recharge providers while meeting financial compliance and audit expectations.
2. Homologated a POS from scratch and integrated banking and payment partners under pandemic deadline pressure without relaxing security gates. (inalterado)
3. Mentored engineers and turned customer payment workflows into shippable C#/.NET and Angular releases with clear ownership boundaries. (inalterado)
4. Treated provider outages, POS homologation, and banking rules as the product itself, not side chores around the API.

**printHighlights — PT:**
1. Liderei uma plataforma bancária de microsserviços que conectava dezenas de provedores de recarga de transporte, atendendo às exigências de compliance financeiro e auditoria.
2. Homologuei um POS do zero e integrei parceiros bancários e de pagamento sob pressão de prazos durante a pandemia, sem relaxar os gates de segurança.
3. Mentorei engenheiros e transformei workflows de pagamento de clientes em releases C#/.NET e Angular entregáveis, com fronteiras claras de responsabilidade.
4. Tratei indisponibilidade de provedores, homologação de POS e regras bancárias como o produto em si — não como tarefas secundárias ao redor da API.

**extendedHighlights — Old EN:**
1. Stack emphasis: event-driven integrations with RabbitMQ under AWS-hosted services.

**extendedHighlights — New EN:**
1. Stack emphasis: event-driven integrations with RabbitMQ across AWS-hosted services.

**extendedHighlights — PT:**
1. Ênfase de stack: integrações orientadas a eventos com RabbitMQ em serviços hospedados na AWS.

**technologies:** C#, .NET Core, RabbitMQ, PostgreSQL, Angular, AWS, Docker (inalterado nos dois idiomas).

### 5.5 RZX Tecnologia

- **company:** RZX Tecnologia (inalterado) · **title:** `Full Stack Software Engineer / Technical Lead` (inglês nos dois idiomas)
- **dates EN:** `Jan 2016 – Dec 2018` · **dates PT:** `Jan 2016 – Dez 2018`

**printHighlights — Old EN:**
1. Owned the full industrial product — Angular/React operator UIs and backend services — for real-time offshore operational data from domain model through deploy.
2. Designed 24/7 surfaces with WebSockets, workers, shared state, and microservice middleware so ingest spikes could not stall the control UI.
3. Kept live operational grids usable with list virtualization and OnPush / memoized rendering under continuous field updates.
4. Shipped a platform selected for offshore oil and gas; later expanded as Cognittiv and still runs — continued as consultant after the transition.

**printHighlights — New EN:**
1. Owned the full industrial product — Angular/React operator UIs and backend services for real-time offshore operational data — from domain model through deploy.
2. Designed 24/7 surfaces with WebSockets, workers, shared state, and microservice middleware so ingest spikes could not stall the control UI. (inalterado)
3. Kept live operational grids usable with list virtualization and OnPush / memoized rendering under continuous field updates. (inalterado)
4. Shipped a platform selected for offshore oil and gas, later expanded as Cognittiv and still running; I continued as consultant after the transition.

**printHighlights — PT:**
1. Fui responsável pelo produto industrial completo — UIs de operador em Angular/React e serviços de backend para dados operacionais offshore em tempo real — do modelo de domínio até o deploy.
2. Projetei superfícies 24/7 com WebSockets, workers, estado compartilhado e middleware de microsserviços para que picos de ingestão não travassem a UI de controle.
3. Mantive grids operacionais ao vivo utilizáveis com virtualização de listas e renderização OnPush / memoizada sob atualizações contínuas de campo.
4. Entreguei uma plataforma selecionada para óleo e gás offshore, depois expandida como Cognittiv e ainda em execução; continuei como consultor após a transição.

**extendedHighlights — Old EN:**
1. Prioritized trustworthy live state for offshore operators over feature count.
2. Grew from intern to technical lead ownership of the core platform.

**extendedHighlights — New EN:**
1. Prioritized trustworthy live state for offshore operators over feature count. (inalterado)
2. Grew from intern to technical lead, owning the core platform.

**extendedHighlights — PT:**
1. Priorizei estado ao vivo confiável para operadores offshore em vez de quantidade de funcionalidades.
2. Cresci de estagiário a technical lead, assumindo a responsabilidade pela plataforma central.

**technologies:** Node.js, Angular, React, WebSockets, Workers, Docker, Redis, PostgreSQL (inalterado nos dois idiomas).

### 5.6 SaskPower

- **company:** SaskPower (inalterado) · **title:** `Software Developer Intern` (inglês nos dois idiomas)
- **dates EN:** `May 2015 – Aug 2015` · **dates PT:** `Mai 2015 – Ago 2015`

**printHighlights — Old EN:**
1. Built ISO-compliant hybrid mobile apps for internal utility operations during a summer internship in Regina, Saskatchewan, Canada.
2. Delivered Cordova and JavaScript clients used by field and office staff for day-to-day utility workflows under ISO process constraints.
3. Collaborated with Canadian utility stakeholders to ship usable tools in one summer term without sacrificing process compliance.

**printHighlights — New EN:**
1. Built ISO-compliant hybrid mobile apps for internal utility operations during a summer internship in Regina, Saskatchewan, Canada. (inalterado)
2. Delivered Cordova and JavaScript clients used by field and office staff for day-to-day utility workflows under ISO process constraints. (inalterado)
3. Collaborated with Canadian utility stakeholders to ship usable tools in a single summer term without sacrificing process compliance.

**printHighlights — PT:**
1. Construí apps móveis híbridos em conformidade com ISO para operações internas da utility durante um estágio de verão em Regina, Saskatchewan, Canadá.
2. Entreguei clientes Cordova e JavaScript usados por equipes de campo e escritório nos workflows do dia a dia da utility, sob restrições de processo ISO.
3. Colaborei com stakeholders canadenses da utility para entregar ferramentas utilizáveis em um único período de verão, sem sacrificar a conformidade de processos.

Nota: `utility` mantido como termo de setor (não inferir "empresa de energia elétrica" — o texto atual diz apenas "utility").

**extendedHighlights — Old EN:**
1. Internal utility tools succeed when workflows are process-compliant and trustworthy for field staff — polish is secondary.

**extendedHighlights — New EN:**
1. Internal utility tools succeed when workflows are process-compliant and trustworthy for field staff; polish is secondary.

**extendedHighlights — PT:**
1. Ferramentas internas de utility têm sucesso quando os workflows estão em conformidade com os processos e são confiáveis para as equipes de campo — polimento é secundário.

**technologies:** Apache Cordova, jQuery, JavaScript, HTML/CSS (inalterado nos dois idiomas).

---

## 6. Projects

URLs de demo seguem as Global Constraints (ver decisão 0.1). Repositórios inalterados.

### 6.1 PromptDesk

- **name:** PromptDesk · **href:** `https://promptdesk.gflab.dev` (inalterado) · **repoHref:** `https://github.com/Guilheeeeeeerme/promptdesk` (inalterado)
- **tagline EN:** `Guardrailed AI support` (inalterado) · **tagline PT:** `Suporte de IA com guardrails`

**Old EN summary:**
> Guardrailed support demo with bounded context, isolated demo sessions, screened outputs, structured logs, and health-checked async workers.

**New EN summary:**
> AI support demo with guardrails: bounded context, isolated demo sessions, screened outputs, structured logs, and health-checked async workers.

**PT:**
> Demo de suporte de IA com guardrails: bounded context, sessões de demo isoladas, screened outputs, logs estruturados e workers assíncronos health-checked.

Capacidades pinadas (EN e PT): `bounded context`, `screened outputs`, `health-checked`.

### 6.2 Argus

- **name:** Argus · **href:** `https://app.argus.gflab.dev` (**era** `https://app.argus.ferredemo.dev`) · **repoHref:** `https://github.com/Guilheeeeeeerme/argus` (inalterado)
- **tagline EN:** `Multimodal triage pipeline` (inalterado) · **tagline PT:** `Pipeline de triagem multimodal`

**Old EN summary:**
> Multimodal triage demo with camera ingestion, VLM processing, and operator-facing MFEs for company-scoped decisions.

**New EN summary:**
> Multimodal triage demo: camera ingestion, VLM processing, and operator-facing MFEs for company-scoped decisions.

**PT:**
> Demo de triagem multimodal com ingestão de câmeras, processamento VLM e MFEs voltados a operadores para decisões no escopo de cada empresa.

Capacidades pinadas: EN `camera ingestion`, `VLM`; PT `ingestão de câmeras`, `VLM`. Sem evals offline, sem execução ao vivo verificada — apenas as capacidades públicas confirmadas.

### 6.3 Concurseria

- **name:** Concurseria · **href:** `https://app.concurseria.gflab.dev` (**era** `https://app.concurseria.ferredemo.dev`) · **repoHref:** `https://github.com/Guilheeeeeeerme/quizzeira` (inalterado)
- **tagline EN:** `Eval-gated AI study content` (inalterado) · **tagline PT:** `Conteúdo de estudo com IA com gate de evals`

**Old EN summary:**
> AI study content workflow using Gemini/JEV decisions, asynchronous workers, and an Eval publish gate that blocks unapproved releases.

**New EN summary:**
> AI study content workflow: Gemini/JEV decisions, asynchronous workers, and an Eval publish gate that blocks unapproved releases.

**PT:**
> Workflow de conteúdo de estudo com IA: decisões Gemini/JEV, workers assíncronos e um Eval publish gate que bloqueia publicações não aprovadas.

Capacidade pinada (EN e PT): `Eval publish gate`.

---

## 7. Skills — 11 grupos

**EN: todos os valores inalterados** (já são listas diretas de métodos/tecnologias; nenhuma edição necessária). Apenas os labels e valores descritivos ganham versão PT. Nomes de tecnologia não se traduzem.

| # | label EN (inalterado) | label PT | value EN (inalterado) | value PT |
| --- | --- | --- | --- | --- |
| 1 | Featured | Destaques | Observability-Driven Engineering, Evaluation-Driven Development, Agent Harnesses & Skills, Forward Deployment Engineering, Reversible Delivery, Distributed Systems | Engenharia orientada a observabilidade, Desenvolvimento orientado a evals, Harnesses e skills de agentes, Forward Deployment Engineering, Entrega reversível, Sistemas distribuídos |
| 2 | Agent Engineering | Engenharia de agentes | Spec-Driven Development, Tool & Context Design, Fresh-Context Review, TDD, Human-in-the-Loop Guardrails | Spec-Driven Development, Design de ferramentas e contexto, Revisão em contexto novo (fresh-context), TDD, Guardrails human-in-the-loop |
| 3 | Knowledge Systems | Sistemas de conhecimento | ADRs, Domain Modeling, Runbooks, Obsidian, Repository Context | ADRs, Modelagem de domínio, Runbooks, Obsidian, Contexto de repositório |
| 4 | Experimentation & Operations | Experimentação e operações | PostHog, Sentry, Grafana, Datadog, Ephemeral Previews, Feature Flags, Slack Integrations | PostHog, Sentry, Grafana, Datadog, Previews efêmeros, Feature flags, Integrações com Slack |
| 5 | AI Systems | Sistemas de IA | Gemini, OpenRouter, Multi-Model Evals, VLM Pipelines, Cost/Quality Analysis, Tenant Isolation | Gemini, OpenRouter, Evals multi-modelo, Pipelines VLM, Análise de custo/qualidade, Isolamento por tenant |
| 6 | Languages | Linguagens | JavaScript, TypeScript, Java, Python, C#/.NET | JavaScript, TypeScript, Java, Python, C#/.NET (inalterado) |
| 7 | Frontend | Frontend | React, Angular, Redux, NgRx, Micro Frontends, Virtualization, OnPush / memoized renders | React, Angular, Redux, NgRx, Micro Frontends, Virtualização, OnPush / renders memoizados |
| 8 | Backend | Backend | Node.js, NestJS, Express, Fastify, FastAPI, .NET Core, REST, GraphQL, Hasura, Keycloak | idêntico (inalterado) |
| 9 | Data & Messaging | Dados e mensageria | MySQL, PostgreSQL (RLS), Redis, RabbitMQ, Amazon SQS, NATS, BullMQ, WebSockets | idêntico (inalterado) |
| 10 | Infra | Infra | Docker, Git, AWS, Azure, GitHub Actions, MinIO, Workers, Supabase, Trigger.dev | idêntico (inalterado) |
| 11 | Architecture | Arquitetura | DDD, Event-Driven Architecture, Microservices, Distributed Systems, MES | DDD, Arquitetura orientada a eventos, Microsserviços, Sistemas distribuídos, MES |

Plugins/frameworks de workflow (EGM, Superpowers, Matt Pocock Skills) ausentes de todos os campos acima — aparecem somente no documento Approach (§8).

---

## 8. Engineering Approach

### 8.1 EN canônico

`docs/ENGINEERING_APPROACH.md` permanece **inalterado** (canônico; intro + 5 pilares + workflow references). Nenhuma reescrita EN proposta para este documento.

### 8.2 Rascunho de `docs/ENGINEERING_APPROACH.pt-BR.md`

Títulos de pilar PT propostos (serão pinados pela validação no Step 3):

1. `Instrumentar antes de mudar`
2. `Tornar a experimentação barata e reversível`
3. `Construir harnesses, não apenas prompts`
4. `Verificar de forma independente`
5. `Tornar o conhecimento do sistema durável e acessível`

Conteúdo completo proposto (copiar verbatim para o arquivo no Step 4, após aprovação):

```markdown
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
```

Nomes preservados verbatim: `Elephant-Goldfish Model`, `EGM`, `Superpowers`, `Matt Pocock Skills`, `Obsidian`, `Slack`. Estrutura idêntica ao EN: intro + 5 pilares + workflow references; mesmos fatos, sem acréscimos.

---

## 9. Education, Languages, meta e skillsKeywords

### 9.1 Education (4 entradas — todas entram em tela e PDF nos dois idiomas)

| # | degree EN (inalterado) | degree PT | school EN (inalterado) | school PT | dates EN | dates PT | note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | MBA in Software Engineering with AI | MBA em Engenharia de Software com IA | Faculdade Full Cycle de Tecnologia (FCTECH), Brazil | Faculdade Full Cycle de Tecnologia (FCTECH), Brasil | 2026 – present | 2026 – atual | — |
| 2 | Master's Candidate — Computer Science & Technology (incomplete) | Mestrando — Ciência da Computação e Tecnologia (incompleto) | Federal University of Itajubá (UNIFEI), Brazil | Federal University of Itajubá (UNIFEI), Brasil | 2019 – 2021 | 2019 – 2021 | EN inalterado: `Research discontinued due to project termination; plans to resume.` · PT: `Pesquisa descontinuada devido ao encerramento do projeto; há planos de retomada.` |
| 3 | Bachelor of Information Systems | Bacharelado em Sistemas de Informação | Federal University of Itajubá (UNIFEI), Brazil | Federal University of Itajubá (UNIFEI), Brasil | 2011 – 2016 | 2011 – 2016 | — |
| 4 | Computer Science Exchange Program | Programa de Intercâmbio em Ciência da Computação | University of Regina, Canada | University of Regina, Canadá | 2014 | 2014 | `screenOnly: true` removido (spec §8): entra em tela e PDF |

Nomes de universidades são nomes próprios: mantidos na forma atual; apenas o país é traduzido (`Brazil` → `Brasil`, `Canada` → `Canadá`).

### 9.2 Languages

| EN (inalterado) | PT |
| --- | --- |
| English · Fluent | Inglês · Fluente |
| Portuguese · Native | Português · Nativo |

### 9.3 meta

- **title (EN e PT, inalterado):** `Guilherme Ferreira — Software Engineer · Agent-Ready Systems`
- **description EN (inalterado):** `Guilherme Ferreira — software engineer building observable, measurable, agent-ready systems through forward deployment engineering, evals, and full-stack architecture.`
- **description PT (proposta):** `Guilherme Ferreira — engenheiro de software que constrói sistemas observáveis, mensuráveis e agent-ready por meio de forward deployment engineering, evals e arquitetura full-stack.`
- **siteUrl (inalterado):** `https://guilheeeeeeerme.github.io/resume/`

### 9.4 skillsKeywords

Proposta: manter a string atual **verbatim em EN nos dois arquivos** (é vocabulário SEO, majoritariamente nomes de tecnologia; inclui `Software Engineer`, `OWASP LLM Top 10`, `Claude`, `Cursor`, `OpenCode`, `LLM Systems`, `Manufacturing Execution Systems` etc.). Traduzir keywords arriscaria perder cobertura de busca sem ganho factual. Sinalizar no gate se o Gui preferir uma variante PT.

---

## 10. Checklist de preservação fato a fato

Legenda: **EN** = onde o fato sobrevive na copy nova EN (seções deste documento); **PT** = onde sobrevive na tradução. "inalterado" = texto idêntico ao atual.

### 10.1 Identidade e contatos

| Fato | Fonte atual | EN | PT |
| --- | --- | --- | --- |
| Nome Guilherme Ferreira | `name` | §1 inalterado | §1 |
| Headline `Software Engineer · Agent-Ready Systems` | `headline` | §1 verbatim | §1 verbatim (inglês) |
| Localização Brazil / Brasil | `location`, `contact[0]` | §1 `Brazil` | §1 `Brasil` |
| Telefone +55 35 98869-5696 + href tel | `phone`, `contact` | §1 inalterado | §1 inalterado |
| E-mail guilhermesin2011@gmail.com + href mailto | `email`, `contact` | §1 inalterado | §1 inalterado |
| LinkedIn URL + label + printLabel | `links`, `contact` | §1 inalterado | §1 inalterado |
| GitHub URL + label | `links`, `contact` | §1 inalterado | §1 inalterado |
| siteUrl github.io/resume | `meta.siteUrl` | §9.3 inalterado | §9.3 inalterado |

### 10.2 Números e marcos aprovados

| Fato | EN | PT |
| --- | --- | --- |
| 10+ anos de experiência (único número de carreira aprovado) | §2 `10+ years` | §2 `mais de 10 anos` |
| Foco desde 2025 | §2, §8.1 (canônico) | §2, §8.2 |
| Resultados recentes qualitativos, sem números novos | §§3–5 (nenhum número inserido) | idem |
| Períodos verbatim: `Sep 2026 – Present`, `Apr 2024 – Aug 2026` | §5.1, §5.2 | `Set 2026 – Atual`, `Abr 2024 – Ago 2026` |

### 10.3 Empresas, títulos e cronologia (6 experiências)

| Empresa | Título (inglês nos dois idiomas) | Período EN | Período PT | Seção |
| --- | --- | --- | --- | --- |
| Toptal (empregadora; sem qualificação de vínculo; cliente não identificado) | Software Engineer · FDE & AI Systems | Sep 2026 – Present | Set 2026 – Atual | §5.1 |
| MachineMetrics | Full Stack Software Engineer | Apr 2024 – Aug 2026 | Abr 2024 – Ago 2026 | §5.2 |
| Creed Interactive · Mariner | Software Engineer / Consultant | Jul 2021 – Apr 2024 | Jul 2021 – Abr 2024 | §5.3 |
| B2ML Sistemas | Full Stack Software Engineer / Technical Lead | Jan 2019 – Jul 2021 | Jan 2019 – Jul 2021 | §5.4 |
| RZX Tecnologia | Full Stack Software Engineer / Technical Lead | Jan 2016 – Dec 2018 | Jan 2016 – Dez 2018 | §5.5 |
| SaskPower | Software Developer Intern | May 2015 – Aug 2015 | Mai 2015 – Ago 2015 | §5.6 |

Cronologia não expandida; sub-períodos Creed/Mariner preservados no extendedHighlight (§5.3): `Nov 2022 – Apr 2024` / `Jul 2021 – Nov 2022` (PT: `Nov 2022 – Abr 2024` / `Jul 2021 – Nov 2022`).

### 10.4 Capacidades por experiência (todas sobrevivem)

| Capacidade / nuance | EN | PT |
| --- | --- | --- |
| Toptal: observabilidade product-wide (telemetria, erros, métricas operacionais), baselines + critérios de aceitação antes de mudanças | §5.1 print 1 | §5.1 print 1 |
| Toptal: uploads desktop/mobile, instrumentação, simulações Android staging repetidas, falhas observadas guiam mudanças | §5.1 print 2 | §5.1 print 2 |
| Toptal: editor pesado no navegador, tamanhos representativos de projeto, sinais de performance → renderização/carregamento | §5.1 print 3 | §5.1 print 3 |
| Toptal: comparações em lote Gemini/OpenRouter (qualidade + custo), inputs repetíveis → seleção de modelos | §5.1 print 4 | §5.1 print 4 |
| Toptal: experimentos controlados, previews efêmeros, feature flags, workflows de agentes spec-driven, revisável + reversível | §5.1 print 5 | §5.1 print 5 |
| Toptal: contexto durável, skills reutilizáveis, revisão fresh-context independente, evidência por mudança, auditável + repetível | §5.1 ext 1 | §5.1 ext 1 |
| MM: MES React para operadores CNC, IoT + ERP alto volume, agendar/executar/recuperar trabalho mid-shift | §5.2 print 1 | §5.2 print 1 |
| MM: Waiting For Work, máquinas paletizadas, FAI, labor reporting, contagem de peças, agendamento, ETTC; modelos ERP-driven/labor-based/legacy | §5.2 print 2 + §4.2 (WFW) | idem |
| MM: UIs 24/7, WebSockets, web workers, estado Redux-style, middleware de microsserviços isolando ingestão | §5.2 print 3 | §5.2 print 3 |
| MM: grids ao vivo sob burst, virtualização de listas, re-renders seletivos memoizados, sem full-tree refresh | §5.2 print 4 | §5.2 print 4 |
| MM: APIs/migrações/incidentes end to end; SDD (spec-driven development) + orquestração de agentes; intenção explícita sob restrições de manufatura | §5.2 print 5 | §5.2 print 5 |
| MM: ERP intent ↔ realidade da máquina; idle time, filas de paletes, first-article checks, labor coerentes mid-shift | §5.2 print 6 | §5.2 print 6 |
| MM: PRDs/specs → worktrees paralelos + revisão por subagentes; fluxos/migrações/modos de falha antes do volume de código | §5.2 ext 1 | §5.2 ext 1 |
| Creed/Mariner: Angular always-on, telemetria contínua não congela telas em pico | §5.3 print 1 | §5.3 print 1 |
| Creed/Mariner: CDK virtual scrolling, OnPush, WebSockets, workers, NgRx; middleware fora do processo da UI | §5.3 print 2 | §5.3 print 2 |
| Creed: migração SSO Keycloak, navegação super-app, MFEs Angular/React, fronteira de identidade única, troca de produtos intacta | §5.3 print 3 | §5.3 print 3 |
| Creed: serviços NestJS, plataforma Dockerizada, stakeholders estoque/logística/operações, ferramental estável | §5.3 print 4 | §5.3 print 4 |
| Creed/Mariner: latência como risco de produção; jank = perda de confiança; SSO + tenancy MFE coerentes | §5.3 print 5 | §5.3 print 5 |
| B2ML: plataforma bancária de microsserviços, dezenas de provedores de recarga de transporte, compliance + auditoria | §5.4 print 1 | §5.4 print 1 |
| B2ML: POS do zero, homologação, parceiros bancários/pagamento, prazos pandemia, gates de segurança mantidos | §5.4 print 2 | §5.4 print 2 |
| B2ML: mentoria, workflows de pagamento → releases C#/.NET + Angular, fronteiras de ownership | §5.4 print 3 | §5.4 print 3 |
| B2ML: outages/homologação/regras bancárias como produto, não tarefas secundárias | §5.4 print 4 | §5.4 print 4 |
| B2ML: integrações event-driven RabbitMQ em serviços AWS | §5.4 ext 1 | §5.4 ext 1 |
| RZX: produto industrial completo, UIs Angular/React + backend, dados offshore em tempo real, domínio → deploy | §5.5 print 1 | §5.5 print 1 |
| RZX: superfícies 24/7, WebSockets/workers/estado compartilhado/middleware, picos de ingestão não travam UI de controle | §5.5 print 2 | §5.5 print 2 |
| RZX: grids operacionais, virtualização + OnPush/memoized, atualizações contínuas de campo | §5.5 print 3 | §5.5 print 3 |
| RZX: plataforma selecionada para óleo e gás offshore; expandida como Cognittiv; ainda roda; consultoria após transição | §5.5 print 4 + §4.3 | idem |
| RZX: estado ao vivo confiável > quantidade de features; estagiário → technical lead da plataforma central | §5.5 ext 1–2 | §5.5 ext 1–2 |
| SaskPower: apps móveis híbridos ISO-compliant, operações internas utility, estágio de verão, Regina/Saskatchewan/Canadá | §5.6 print 1 | §5.6 print 1 |
| SaskPower: clientes Cordova + JavaScript, campo + escritório, workflows diários, restrições de processo ISO | §5.6 print 2 | §5.6 print 2 |
| SaskPower: stakeholders canadenses, ferramentas utilizáveis em um verão, conformidade preservada | §5.6 print 3 | §5.6 print 3 |
| SaskPower: sucesso = conformidade + confiança do campo; polimento secundário | §5.6 ext 1 | §5.6 ext 1 |
| Tecnologias por experiência (6 listas) | §5 inalteradas | §5 inalteradas |

### 10.5 Projetos (capacidades + URLs)

| Fato | EN | PT |
| --- | --- | --- |
| PromptDesk: bounded context, sessões isoladas, screened outputs, logs estruturados, workers assíncronos health-checked | §6.1 | §6.1 (termos pinados em inglês) |
| PromptDesk demo `https://promptdesk.gflab.dev` + repo promptdesk | §6.1 | §6.1 |
| Argus: camera ingestion, VLM, MFEs para operadores, decisões company-scoped | §6.2 | §6.2 (`ingestão de câmeras`, `VLM`) |
| Argus demo `https://app.argus.gflab.dev` (padrão aprovado; era ferredemo.dev) + repo argus | §6.2 | §6.2 |
| Concurseria: decisões Gemini/JEV, workers assíncronos, Eval publish gate bloqueia releases não aprovados | §6.3 | §6.3 |
| Concurseria demo `https://app.concurseria.gflab.dev` (padrão aprovado; era ferredemo.dev) + repo `Guilheeeeeeerme/quizzeira` | §6.3 | §6.3 |
| Taglines dos 3 projetos | §6 inalterados | §6 traduzidos |

### 10.6 Formação, idiomas e Approach

| Fato | EN | PT |
| --- | --- | --- |
| MBA Software Engineering with AI — FCTECH, 2026 – present | §9.1 inalterado | §9.1 |
| Mestrado incompleto UNIFEI 2019–2021 + nota (projeto encerrado; planos de retomada) | §9.1 inalterado | §9.1 |
| Bacharelado Sistemas de Informação UNIFEI 2011–2016 | §9.1 inalterado | §9.1 |
| Intercâmbio Computer Science — University of Regina, Canadá, 2014 (tela + PDF) | §9.1 | §9.1 |
| English/Fluent, Portuguese/Native | §9.2 | Inglês/Fluente, Português/Nativo |
| Approach: intro + 5 pilares + workflow references | §8.1 canônico inalterado | §8.2 espelho completo |
| EGM / Superpowers / Matt Pocock Skills / Obsidian / Slack só no Approach | §8.1 | §8.2 (nomes verbatim) |
| 11 grupos de skills, Featured primeiro | §7 EN inalterado | §7 PT |
| skillsKeywords (SEO) | §9.4 verbatim | §9.4 verbatim (proposta) |

### 10.7 Limites de divulgação (verificados na copy nova)

- Toptal como empregadora; nenhum qualificador de forma de vínculo; cliente não identificado; cronologia não expandida. ✔
- Resultados recentes (uploads, editor, avaliação de modelos) qualitativos; nenhum número novo além de `10+ years`. ✔
- Argus descrito apenas pelas capacidades públicas confirmadas; sem evals offline nem execução ao vivo verificada. ✔
- Nenhum contexto privado de empregador, disponibilidade, valores ou candidaturas. ✔
- Plugins/frameworks de workflow ausentes dos campos de dados; presentes apenas no Approach. ✔
- Nenhuma alteração de LinkedIn/plataformas externas proposta. ✔

---

## 11. Registro de aprovação (preencher no Step 2)

- [x] Gui aprovou a copy EN reescrita (§§2–7, 9)
- [x] Gui aprovou a tradução PT (§§1–7, 9)
- [x] Gui aprovou o rascunho do `ENGINEERING_APPROACH.pt-BR.md` e os 5 títulos de pilar PT (§8.2)
- [x] Gui aprovou as decisões 0.1–0.10 (ou registrou ajustes abaixo)

**Data da aprovação:** 2026-12-31 (gate copy-first, conversa com o Gui: "aprovado", sem ajustes)
**Ajustes solicitados:** nenhum
