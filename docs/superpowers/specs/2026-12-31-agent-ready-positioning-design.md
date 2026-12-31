# Reposicionamento do resume — Agent-Ready Systems

Data: 2026-12-31
Status: revisão de builder concluída; aguardando aprovação do Gui

## 1. Intenção

Reposicionar o site e o PDF do `resume` em torno de uma tese técnica: tornar aplicações observáveis, mensuráveis e preparadas para que pessoas e agentes de IA possam entendê-las e modificá-las com segurança.

O currículo deve funcionar como autoridade profissional e memória pública de trabalho, não como anúncio de busca por emprego ou disponibilidade para consultoria.

A tecnologia continua importante. A mudança é que a stack deixa de liderar a narrativa e passa a sustentar métodos de instrumentação, experimentação, verificação e evolução de software.

## 2. Objetivos

- Usar a headline `Software Engineer · Agent-Ready Systems`.
- Explicar a mudança de foco iniciada em 2025 com uma bio curta e uma seção detalhada `Engineering Approach`.
- Colocar métodos de engenharia antes da lista de tecnologias.
- Adicionar Toptal como experiência pública de setembro de 2026 até o presente.
- Encerrar MachineMetrics em agosto de 2026 no site e no PDF.
- Apresentar resultados recentes de forma qualitativa e anonimizada, sem inventar números.
- Usar PromptDesk, Concurseria e Argus como evidências honestas do método.
- Atualizar nomes e URLs dos projetos que mudaram.
- Manter o conhecimento publicável em Markdown no próprio repositório.
- Publicar o resultado no GitHub Pages e arquivar um novo PDF verificado.

## 3. Não objetivos

- Não alterar LinkedIn ou qualquer outra plataforma.
- Não nomear o cliente recente da Toptal.
- Não adicionar outros empregadores ao conteúdo público.
- Não incluir bastidores privados de emprego, disponibilidade ou restrições contratuais neste repositório público.
- Não criar versão em português do site ou do PDF.
- Não fazer redesign visual ou refactor amplo da aplicação.
- Não apresentar disponibilidade para novos projetos, vagas ou consultoria.
- Não transformar a seção detalhada em manifesto contra times de engenharia ou trabalho long-term.

## 4. Anti-objetivos

O resultado deve ser evitado se:

- sugerir vínculo full-time com o cliente anonimizado;
- citar números de upload, editor ou evals sem confirmação;
- afirmar que Argus possui evals offline ou execução ao vivo verificada de provedor;
- reduzir o posicionamento a uma lista de plugins ou ferramentas de agente;
- afirmar que tecnologia, arquitetura ou revisão humana deixaram de importar;
- prometer desenvolvimento totalmente autônomo;
- usar linguagem como “empresa refém do time”;
- publicar dados sensíveis em Markdown por causa da nova fonte de verdade.

## 5. Abordagens consideradas

### A. Manter stack e Spec-Driven Delivery no centro

A versão atual já fala de AI Systems e SDD, mas ainda vende principalmente stack e ferramentas. Foi rejeitada por não explicar a mudança real de mentalidade.

### B. Liderar com FDE e autonomia do negócio

Forward Deployment Engineering seria o rótulo principal e a participação dos stakeholders dominaria a narrativa. Foi rejeitada por estreitar o posicionamento e misturar a tese técnica com uma discussão sobre estrutura de times.

### C. Agent-Ready Systems com FDE como método — escolhida

A tese principal é a preparação técnica das aplicações para entendimento e mudança segura por pessoas e agentes. FDE descreve o modo de atuação. A participação por interfaces naturais aparece como capacidade técnica, não como crítica organizacional.

A apresentação terá duas camadas: bio curta para site/PDF e conteúdo aprofundado para o site e Markdown.

## 6. Decisões de conteúdo

### 6.1 Identidade e contato

- Headline: `Software Engineer · Agent-Ready Systems`.
- Localização pública: `Brazil`, sem cidade.
- Site e PDF em inglês.
- Documentação de decisões em pt-BR.
- Manter os canais de contato já existentes, sem CTA de disponibilidade.

### 6.2 Bio curta aprovada como base

> Software engineer with 10+ years building distributed systems across manufacturing, financial services, and real-time operations. Since 2025, I have focused on making applications observable and measurable so humans and AI agents can understand and change them safely. I build production telemetry, reproducible evals, agent harnesses, and reversible delivery workflows around existing products, using forward deployment engineering to turn ambiguous problems into measured experiments and verified improvements.

São permitidos somente ajustes finos de edição e de espaço que preservem o sentido.

### 6.3 Experiências

#### Toptal

- Título: `Software Engineer · FDE & AI Systems`.
- Período: `Sep 2026 – Present`.
- Toptal apresentada como empregadora.
- Não usar `contract`, `freelance`, `confidential client` ou outra descrição do tipo de vínculo.
- Cliente não identificado e não mencionado nos bullets.
- Resultados sem métricas numéricas:
  - instrumentação de produto, erros e operação para criar baselines e critérios de aceite;
  - melhoria de confiabilidade de uploads em desktop e mobile com simulações Android repetidas;
  - análise e otimização de um editor pesado usando grupos representativos de tamanho de projeto;
  - workflows de eval com Gemini e OpenRouter para comparar custo e qualidade entre modelos;
  - uso de ambientes efêmeros, feature flags e ferramentas conectadas para experimentação controlada.

#### MachineMetrics

- Alterar o período para `Apr 2024 – Aug 2026`.
- Preservar o restante do conteúdo já aprovado, salvo ajustes necessários de consistência.

#### Conquistas principais

Os três destaques serão:

1. Toptal e engenharia de produtos preparados para agentes.
2. MachineMetrics e sistemas industriais críticos.
3. RZX e construção completa de produto.

`mostAmazing` deve destacar a atuação recente da Toptal sem identificar o cliente nem usar números.

### 6.4 Engineering Approach

Criar uma seção detalhada para o site e uma versão canônica em `docs/ENGINEERING_APPROACH.md`, cobrindo cinco pilares:

1. **Instrument before changing** — baselines, telemetria de produção, métricas de domínio e critérios de aceite.
2. **Make experimentation cheap and reversible** — ephemeral previews, feature flags, simulações e comparação controlada.
3. **Build harnesses, not just prompts** — skills, ferramentas, contexto de repositório, specs, testes e guardrails.
4. **Verify independently** — evals, testes, revisão com contexto limpo e evidência antes de concluir.
5. **Make system knowledge durable and accessible** — ADRs, runbooks, Obsidian e interfaces naturais, incluindo Slack, para consultar contexto, entender problemas e iniciar mudanças.

Os plugins podem ser citados somente nesta camada detalhada como referências de workflow:

- Elephant-Goldfish Model: elaboração com contexto e revisão independente em contexto limpo.
- Superpowers: brainstorming, planejamento, TDD, debugging sistemático, subagentes e verificação.
- Matt Pocock Skills: skills combináveis para domain modeling, ADRs, specs, tickets, TDD e revisão.

Eles não devem liderar bio, headline ou competências principais.

### 6.5 Competências

Métodos vêm antes da stack. Reorganizar as competências em grupos equivalentes a:

- **Featured:** Observability-Driven Engineering, Evaluation-Driven Development, Agent Harnesses & Skills, Forward Deployment Engineering, Reversible Delivery, Distributed Systems.
- **Agent Engineering:** Spec-Driven Development, Tool & Context Design, Fresh-Context Review, TDD, Human-in-the-Loop Guardrails.
- **Knowledge Systems:** ADRs, Domain Modeling, Runbooks, Obsidian, Repository Context.
- **Experimentation & Operations:** PostHog, Sentry, Grafana, Datadog, Ephemeral Previews, Feature Flags, Slack Integrations.
- **AI Systems:** Gemini, OpenRouter, Multi-Model Evals, VLM Pipelines, Cost/Quality Analysis, Tenant Isolation.
- **Architecture, Frontend, Backend, Data, Infra e Languages:** preservar as tecnologias confirmadas, em posição secundária.

Atualizar `skillsKeywords` e metadados para refletir o novo posicionamento sem remover palavras-chave técnicas válidas.

### 6.6 Projetos

#### PromptDesk

- URL pública: `https://promptdesk.gflab.dev`.
- Evidências: guardrails, contexto limitado, sessões isoladas, screening de saídas, logs estruturados, health checks e workers assíncronos.

#### Concurseria

- Usar o nome público `Concurseria`, mantendo `quizzeira` somente na URL do repositório.
- URL pública: `https://app.concurseria.ferredemo.dev`.
- Evidências: Eval publish gate, decisões Gemini/JEV, workers assíncronos e limites de publicação.

#### Argus

- Manter a URL pública atual documentada pelo projeto.
- Evidências: pipeline multimodal com ingestão de câmeras, processamento VLM e MFEs para operadores.
- Não mencionar evals offline nem sugerir operação ao vivo verificada de provedor.

## 7. Fonte de verdade e documentação

O repositório inteiro passa a ser a referência pública para continuar conversas, com responsabilidades explícitas:

- `src/data/resume.ts`: dados renderizados no site e no PDF.
- `docs/ENGINEERING_APPROACH.md`: narrativa pública detalhada e fonte canônica consumida diretamente pelo site.
- `docs/PROFILE_DECISIONS.md`: decisões públicas duráveis e limites de divulgação.
- `START_HERE.md`: estado público atual, mapa das fontes e próximos passos, sem detalhes de candidaturas ou disponibilidade.
- `RESUME_CLARIFICATIONS.md`: somente dúvidas factuais publicáveis ainda abertas.
- `README.md`: instruções de manutenção e mapa resumido das fontes.
- `OUTSOURCING_PLATFORMS.md`: manter no repositório, mas sanitizar rates, disponibilidade, status de contas/candidaturas e próximos passos operacionais; preservar somente informações públicas e atuais com links para as fontes canônicas.

Não registrar neste repositório o contexto privado usado para decidir o que não publicar. Esse contexto fica no vault privado.

## 8. Implementação

- Preservar React, Vite, TypeScript, estilos e fluxo atual de GitHub Pages.
- Adicionar a seção `Engineering Approach` seguindo os padrões visuais existentes.
- Renderizar o conteúdo dessa seção diretamente de `docs/ENGINEERING_APPROACH.md`, usando o suporte de importação do Vite e um renderer Markdown apropriado, sem duplicar manualmente a narrativa em TypeScript.
- Manter a seção aprofundada fora do PDF.
- Priorizar conteúdo correto e legibilidade. O PDF pode ter até duas páginas; não cortar experiências nem reduzir tipografia apenas para preservar uma página.
- Atualizar `src/data/resume.ts`, metadados e componentes necessários.
- Atualizar a documentação pública antes do deploy.
- Gerar `versions/guilherme-ferreira-resume-2026-12-31.pdf`.
- Deixar o retrabalho do design visual para uma sessão futura.

## 9. Verificação e publicação

Antes de publicar:

- executar `npm ci` se as dependências ainda não estiverem instaladas;
- executar `npm run lint`;
- executar `npm run build`;
- ajustar a validação de impressão e o README para o novo limite de até duas páginas;
- executar `npm run print:a4` e `npm run print:letter` separadamente;
- conferir visualmente a nova seção, quebras de página e ausência de overflow;
- verificar datas, headline, localização, nomes e URLs;
- verificar que nenhum nome privado ou métrica não aprovada entrou no conteúdo;
- verificar que a seção `Engineering Approach` renderiza o conteúdo canônico do Markdown;
- revisar o diff completo.

Após a aprovação do plano e a implementação:

- publicar pelo fluxo existente de `main` e GitHub Actions;
- acompanhar o workflow até concluir;
- verificar `https://guilheeeeeeerme.github.io/resume/`;
- registrar o estado final em `START_HERE.md` e `docs/PROFILE_DECISIONS.md`.

## 10. Revisão independente do builder

As quatro lacunas levantadas foram resolvidas:

1. Toptal será apresentada como empregadora, sem descrição de contrato ou cliente confidencial.
2. `START_HERE.md` e `OUTSOURCING_PLATFORMS.md` serão sanitizados e mantidos.
3. O PDF poderá ter até duas páginas, com novo trabalho de design visual em sessão futura.
4. O site consumirá diretamente `docs/ENGINEERING_APPROACH.md`, evitando duplicação manual.

## 11. Decisões deixadas ao builder

- Estrutura exata do componente `Engineering Approach`, seguindo os componentes existentes.
- Escolha do renderer Markdown mais simples que preserve segurança, build e estilos atuais.
- Ordem dos grupos secundários de skills dentro do limite de duas páginas.
- Ajustes finos de copy para evitar overflow, sem mudar fatos ou tom.
- Como apresentar as limitações de Argus de forma concisa sem transformar o card em um relatório de auditoria.
