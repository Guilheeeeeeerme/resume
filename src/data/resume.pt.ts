import type { Resume } from '../types/resume'

/**
 * PT factual source for the bilingual résumé (approved copy, 2026-12-31).
 * Source of exact strings: docs/superpowers/copy-review/2026-12-31-copy-approval.md
 * Headline e títulos de cargo permanecem em inglês (decisão do Gui, spec §7.4).
 * Datas e localização traduzidas; nomes próprios, URLs e tecnologias inalterados.
 */
export const resumePt: Resume = {
  name: 'Guilherme Ferreira',
  headline: 'Software Engineer · Agent-Ready Systems',
  location: 'Brasil',
  phone: {
    label: '+55 35 98869-5696',
    href: 'tel:+5535988695696',
  },
  email: {
    label: 'guilhermesin2011@gmail.com',
    href: 'mailto:guilhermesin2011@gmail.com',
  },
  links: [
    {
      label: 'linkedin.com/in/guilheeeeeeerme',
      href: 'https://www.linkedin.com/in/guilheeeeeeerme/',
    },
    {
      label: 'github.com/Guilheeeeeeerme',
      href: 'https://github.com/Guilheeeeeeerme',
    },
  ],
  contact: [
    { label: 'Brasil' },
    {
      label: '+55 35 98869-5696',
      href: 'tel:+5535988695696',
    },
    {
      label: 'guilhermesin2011@gmail.com',
      href: 'mailto:guilhermesin2011@gmail.com',
    },
    {
      label: 'linkedin.com/in/guilheeeeeeerme',
      href: 'https://www.linkedin.com/in/guilheeeeeeerme/',
      printLabel: 'linkedin.com/in/guilheeeeeeerme',
    },
    {
      label: 'github.com/Guilheeeeeeerme',
      href: 'https://github.com/Guilheeeeeeerme',
    },
  ],
  summary:
    'Engenheiro de software com mais de 10 anos construindo sistemas distribuídos para manufatura, serviços financeiros e operações em tempo real. Desde 2025, meu foco é tornar aplicações observáveis e mensuráveis, para que pessoas e agentes de IA possam entendê-las e modificá-las com segurança. Ao redor de produtos existentes, construo telemetria de produção, evals reproduzíveis, harnesses de agentes e workflows de entrega reversível. Uso forward deployment engineering para transformar problemas ambíguos em experimentos medidos e melhorias verificadas.',
  mostAmazing:
    'Na Toptal, construí workflows de observabilidade e experimentação ao redor de um produto de IA em produção. Telemetria de produto, rastreamento de erros, métricas operacionais, previews efêmeros e feature flags trabalham juntos, para que performance no navegador, confiabilidade de uploads e qualidade dos modelos melhorem por meio de experimentos medidos.',
  keyAchievements: [
    {
      title: 'Engenharia de produto agent-ready — Toptal',
      description:
        'Conectei telemetria de produto, evals, previews efêmeros e workflows de agentes para melhorar uploads e um editor pesado no navegador, enquanto comparava a qualidade multi-modelo por meio de experimentos controlados.',
    },
    {
      title: 'MES da MachineMetrics — produto crítico de chão de fábrica',
      description:
        'MES sempre ativo sobre uma plataforma IoT + ERP: Waiting For Work (WFW), máquinas paletizadas, FAI, mão de obra e agendamento — UIs ao vivo que não podem travar no meio do turno sob rajadas de dados das máquinas.',
    },
    {
      title: 'Plataforma offshore de óleo e gás (RZX → Cognittiv)',
      description:
        'Construí a plataforma industrial central de ponta a ponta. Foi selecionada para deployment offshore, depois expandida como Cognittiv, e ainda roda em produção.',
    },
  ],
  projects: [
    {
      id: 'promptdesk',
      name: 'PromptDesk',
      tagline: 'Suporte de IA com guardrails',
      summary:
        'Demo de suporte de IA com guardrails: bounded context, sessões de demo isoladas, screened outputs, logs estruturados e workers assíncronos health-checked.',
      href: 'https://promptdesk.gflab.dev',
      repoHref: 'https://github.com/Guilheeeeeeerme/promptdesk',
    },
    {
      id: 'argus',
      name: 'Argus',
      tagline: 'Pipeline de triagem multimodal',
      summary:
        'Demo de triagem multimodal com ingestão de câmeras, processamento VLM e MFEs voltados a operadores para decisões no escopo de cada empresa.',
      href: 'https://app.argus.gflab.dev',
      repoHref: 'https://github.com/Guilheeeeeeerme/argus',
    },
    {
      id: 'concurseria',
      name: 'Concurseria',
      tagline: 'Conteúdo de estudo com IA com gate de evals',
      summary:
        'Workflow de conteúdo de estudo com IA: decisões Gemini/JEV, workers assíncronos e um Eval publish gate que bloqueia publicações não aprovadas.',
      href: 'https://app.concurseria.gflab.dev',
      repoHref: 'https://github.com/Guilheeeeeeerme/quizzeira',
    },
  ],
  skills: [
    {
      label: 'Destaques',
      value:
        'Engenharia orientada a observabilidade, Desenvolvimento orientado a evals, Harnesses e skills de agentes, Forward Deployment Engineering, Entrega reversível, Sistemas distribuídos',
    },
    {
      label: 'Engenharia de agentes',
      value:
        'Spec-Driven Development, Design de ferramentas e contexto, Revisão em contexto novo (fresh-context), TDD, Guardrails human-in-the-loop',
    },
    {
      label: 'Sistemas de conhecimento',
      value: 'ADRs, Modelagem de domínio, Runbooks, Obsidian, Contexto de repositório',
    },
    {
      label: 'Experimentação e operações',
      value:
        'PostHog, Sentry, Grafana, Datadog, Previews efêmeros, Feature flags, Integrações com Slack',
    },
    {
      label: 'Sistemas de IA',
      value:
        'Gemini, OpenRouter, Evals multi-modelo, Pipelines VLM, Análise de custo/qualidade, Isolamento por tenant',
    },
    {
      label: 'Linguagens',
      value: 'JavaScript, TypeScript, Java, Python, C#/.NET',
    },
    {
      label: 'Frontend',
      value:
        'React, Angular, Redux, NgRx, Micro Frontends, Virtualização, OnPush / renders memoizados',
    },
    {
      label: 'Backend',
      value:
        'Node.js, NestJS, Express, Fastify, FastAPI, .NET Core, REST, GraphQL, Hasura, Keycloak',
    },
    {
      label: 'Dados e mensageria',
      value:
        'MySQL, PostgreSQL (RLS), Redis, RabbitMQ, Amazon SQS, NATS, BullMQ, WebSockets',
    },
    {
      label: 'Infra',
      value:
        'Docker, Git, AWS, Azure, GitHub Actions, MinIO, Workers, Supabase, Trigger.dev',
    },
    {
      label: 'Arquitetura',
      value:
        'DDD, Arquitetura orientada a eventos, Microsserviços, Sistemas distribuídos, MES',
    },
  ],
  skillsKeywords:
    'Observability-Driven Engineering, Evaluation-Driven Development, Agent Harnesses & Skills, Forward Deployment Engineering, Reversible Delivery, Distributed Systems, Spec-Driven Development, Tool & Context Design, Fresh-Context Review, TDD, Human-in-the-Loop Guardrails, ADRs, Domain Modeling, Runbooks, Obsidian, Repository Context, PostHog, Sentry, Grafana, Datadog, Ephemeral Previews, Feature Flags, Slack Integrations, Gemini, OpenRouter, Multi-Model Evals, VLM Pipelines, Cost/Quality Analysis, Tenant Isolation, TypeScript, React, Angular, Node.js, NestJS, LLM Systems, Microservices, JavaScript, Java, Python, C#, .NET, Redux, NgRx, Micro Frontends, Express, Fastify, FastAPI, GraphQL, Hasura, Keycloak, MySQL, PostgreSQL, Redis, RabbitMQ, Amazon SQS, NATS, BullMQ, WebSockets, Docker, AWS, Azure, GitHub Actions, Supabase, Trigger.dev, Domain-Driven Design, Event-Driven Architecture, Manufacturing Execution Systems, MES, VLM, OWASP LLM Top 10, Claude, Cursor, OpenCode, Software Engineer',
  experience: [
    {
      id: 'toptal',
      company: 'Toptal',
      title: 'Software Engineer · FDE & AI Systems',
      dates: 'Set 2026 – Atual',
      printHighlights: [
        'Construí observabilidade em todo o produto — telemetria, rastreamento de erros e métricas operacionais — para estabelecer baselines e critérios de aceitação antes de qualquer mudança de comportamento.',
        'Melhorei a confiabilidade de uploads em desktop e mobile por meio de instrumentação e simulações repetidas em staging Android, deixando que as falhas observadas guiassem cada mudança.',
        'Medi e otimizei um editor pesado no navegador em tamanhos representativos de projeto, transformando sinais de performance do navegador em melhorias focadas de renderização e carregamento.',
        'Executei comparações em lote via Gemini/OpenRouter de qualidade e custo dos modelos, com inputs de avaliação repetíveis guiando a seleção de modelos.',
        'Entreguei experimentos controlados por meio de previews efêmeros, feature flags e workflows de agentes orientados a specs, mantendo cada mudança revisável e reversível.',
      ],
      extendedHighlights: [
        'Mantive contexto durável, skills reutilizáveis de agentes e revisão independente em contexto novo (fresh-context); evidências capturadas a cada mudança tornaram as decisões de implementação auditáveis e repetíveis.',
      ],
      technologies: [
        'React',
        'Node.js',
        'TypeScript',
        'Supabase',
        'Trigger.dev',
        'Amazon SQS',
        'PostHog',
        'Sentry',
        'Grafana',
        'Datadog',
        'Gemini',
        'OpenRouter',
      ],
    },
    {
      id: 'machinemetrics',
      company: 'MachineMetrics',
      title: 'Full Stack Software Engineer',
      dates: 'Abr 2024 – Ago 2026',
      printHighlights: [
        'Entreguei um MES em React para operadores CNC sobre uma plataforma IoT + ERP de alto volume, com funcionalidades que mapeiam como as fábricas agendam, executam e recuperam trabalho no meio do turno.',
        'Entreguei Waiting For Work, máquinas paletizadas, FAI, apontamento de mão de obra, contagem de peças, agendamento e ETTC nos modelos de produção orientados a ERP, baseados em mão de obra e legados.',
        'Reforcei UIs de chão de fábrica 24/7 com WebSockets, web workers, estado estilo Redux e middleware de microsserviços isolando a ingestão de telemetria das regras de domínio e da apresentação.',
        'Mantive grids ao vivo utilizáveis sob rajadas de eventos das máquinas com virtualização de listas e re-renderizações seletivas memoizadas, evitando refreshes da árvore inteira a cada atualização.',
        'Fui responsável de ponta a ponta por APIs, migrações e incidentes de produção, e conduzi desenvolvimento orientado a specs com orquestração de agentes para manter a intenção do produto explícita sob restrições de manufatura.',
        'Conectei a intenção do ERP à realidade das máquinas, mantendo tempo ocioso, filas de paletes, verificações de primeira peça e mão de obra coerentes para os operadores no meio do turno.',
      ],
      extendedHighlights: [
        'PRDs e specs conduzem worktrees paralelos e revisão por subagentes, para que fluxos de eventos, migrações e modos de falha estejam definidos antes de o volume de código crescer.',
      ],
      technologies: [
        'React',
        'Node.js',
        'TypeScript',
        'WebSockets',
        'Workers',
        'MySQL',
        'Redis',
        'NATS',
        'Hasura',
        'GraphQL',
      ],
    },
    {
      id: 'creed-mariner',
      company: 'Creed Interactive · Mariner',
      title: 'Software Engineer / Consultant',
      dates: 'Jul 2021 – Abr 2024',
      printHighlights: [
        'Na Mariner, otimizei apps Angular de chão de fábrica sempre ativos para que a telemetria industrial contínua não congelasse as telas dos operadores em picos de carga.',
        'Reduzi tempestades de renderização com virtual scrolling estilo CDK, change detection OnPush, WebSockets, workers e NgRx; o middleware manteve os pipelines de ingestão fora do processo da UI.',
        'Na Creed, liderei a migração de SSO para Keycloak e uma camada de navegação super-app, para que múltiplos MFEs Angular/React compartilhassem uma única fronteira de identidade sem quebrar a troca entre produtos.',
        'Entreguei serviços NestJS e componentes de plataforma dockerizados com stakeholders de estoque, logística e operações que precisavam de ferramental industrial estável no dia a dia.',
        'Tratei latência no chão de fábrica como risco de produção: travamentos são lidos como perda de confiança do chão de fábrica, e SSO e tenancy dos MFEs precisavam concordar para a suíte parecer unificada.',
      ],
      extendedHighlights: [
        'Período na Creed: Nov 2022 – Abr 2024; na Mariner: Jul 2021 – Nov 2022 — entrega industrial e enterprise consecutiva.',
      ],
      technologies: [
        'Angular',
        'React',
        'NgRx',
        'WebSockets',
        'Workers',
        'NestJS',
        'Keycloak',
        'Docker',
        'Azure',
      ],
    },
    {
      id: 'b2ml',
      company: 'B2ML Sistemas',
      title: 'Full Stack Software Engineer / Technical Lead',
      dates: 'Jan 2019 – Jul 2021',
      printHighlights: [
        'Liderei uma plataforma bancária de microsserviços que conectava dezenas de provedores de recarga de transporte, atendendo às exigências de compliance financeiro e auditoria.',
        'Homologuei um POS do zero e integrei parceiros bancários e de pagamento sob pressão de prazos durante a pandemia, sem relaxar os gates de segurança.',
        'Mentorei engenheiros e transformei workflows de pagamento de clientes em releases C#/.NET e Angular entregáveis, com fronteiras claras de responsabilidade.',
        'Tratei indisponibilidade de provedores, homologação de POS e regras bancárias como o produto em si — não como tarefas secundárias ao redor da API.',
      ],
      extendedHighlights: [
        'Ênfase de stack: integrações orientadas a eventos com RabbitMQ em serviços hospedados na AWS.',
      ],
      technologies: [
        'C#',
        '.NET Core',
        'RabbitMQ',
        'PostgreSQL',
        'Angular',
        'AWS',
        'Docker',
      ],
    },
    {
      id: 'rzx',
      company: 'RZX Tecnologia',
      title: 'Full Stack Software Engineer / Technical Lead',
      dates: 'Jan 2016 – Dez 2018',
      printHighlights: [
        'Fui responsável pelo produto industrial completo — UIs de operador em Angular/React e serviços de backend para dados operacionais offshore em tempo real — do modelo de domínio até o deploy.',
        'Projetei superfícies 24/7 com WebSockets, workers, estado compartilhado e middleware de microsserviços para que picos de ingestão não travassem a UI de controle.',
        'Mantive grids operacionais ao vivo utilizáveis com virtualização de listas e renderização OnPush / memoizada sob atualizações contínuas de campo.',
        'Entreguei uma plataforma selecionada para óleo e gás offshore, depois expandida como Cognittiv e ainda em execução; continuei como consultor após a transição.',
      ],
      extendedHighlights: [
        'Priorizei estado ao vivo confiável para operadores offshore em vez de quantidade de funcionalidades.',
        'Cresci de estagiário a technical lead, assumindo a responsabilidade pela plataforma central.',
      ],
      technologies: [
        'Node.js',
        'Angular',
        'React',
        'WebSockets',
        'Workers',
        'Docker',
        'Redis',
        'PostgreSQL',
      ],
    },
    {
      id: 'saskpower',
      company: 'SaskPower',
      title: 'Software Developer Intern',
      dates: 'Mai 2015 – Ago 2015',
      printHighlights: [
        'Construí apps móveis híbridos em conformidade com ISO para operações internas da utility durante um estágio de verão em Regina, Saskatchewan, Canadá.',
        'Entreguei clientes Cordova e JavaScript usados por equipes de campo e escritório nos workflows do dia a dia da utility, sob restrições de processo ISO.',
        'Colaborei com stakeholders canadenses da utility para entregar ferramentas utilizáveis em um único período de verão, sem sacrificar a conformidade de processos.',
      ],
      extendedHighlights: [
        'Ferramentas internas de utility têm sucesso quando os workflows estão em conformidade com os processos e são confiáveis para as equipes de campo — polimento é secundário.',
      ],
      technologies: ['Apache Cordova', 'jQuery', 'JavaScript', 'HTML/CSS'],
    },
  ],
  education: [
    {
      degree: 'MBA em Engenharia de Software com IA',
      school: 'Faculdade Full Cycle de Tecnologia (FCTECH), Brasil',
      dates: '2026 – atual',
    },
    {
      degree: 'Mestrando — Ciência da Computação e Tecnologia (incompleto)',
      school: 'Federal University of Itajubá (UNIFEI), Brasil',
      dates: '2019 – 2021',
      note: 'Pesquisa descontinuada devido ao encerramento do projeto; há planos de retomada.',
    },
    {
      degree: 'Bacharelado em Sistemas de Informação',
      school: 'Federal University of Itajubá (UNIFEI), Brasil',
      dates: '2011 – 2016',
    },
    {
      degree: 'Programa de Intercâmbio em Ciência da Computação',
      school: 'University of Regina, Canadá',
      dates: '2014',
    },
  ],
  languages: [
    { name: 'Inglês', level: 'Fluente' },
    { name: 'Português', level: 'Nativo' },
  ],
  meta: {
    title: 'Guilherme Ferreira — Software Engineer · Agent-Ready Systems',
    description:
      'Guilherme Ferreira — engenheiro de software que constrói sistemas observáveis, mensuráveis e agent-ready por meio de forward deployment engineering, evals e arquitetura full-stack.',
    siteUrl: 'https://guilheeeeeeerme.github.io/resume/',
  },
}
