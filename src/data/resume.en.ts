import type { Resume } from '../types/resume'

/**
 * EN factual source for the bilingual résumé (approved copy, 2026-12-31).
 * Source of exact strings: docs/superpowers/copy-review/2026-12-31-copy-approval.md
 * printHighlights + extendedHighlights → screen and PDF
 * projects → public NDA-safe demos (Made, not Did)
 */
export const resumeEn: Resume = {
  name: 'Guilherme Ferreira',
  headline: 'Software Engineer · Agent-Ready Systems',
  location: 'Brazil',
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
    { label: 'Brazil' },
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
    'Software engineer with 10+ years building distributed systems for manufacturing, financial services, and real-time operations. Since 2025, my focus is making applications observable and measurable, so both humans and AI agents can understand them and change them safely. Around existing products, I build production telemetry, reproducible evals, agent harnesses, and reversible delivery workflows. I use forward deployment engineering to turn ambiguous problems into measured experiments and verified improvements.',
  mostAmazing:
    'At Toptal, I built observability and experimentation workflows around a production AI product. Product telemetry, error tracking, operational metrics, ephemeral previews, and feature flags work together, so browser performance, upload reliability, and model quality improve through measured experiments.',
  keyAchievements: [
    {
      title: 'Agent-ready product engineering — Toptal',
      description:
        'Connected product telemetry, evals, ephemeral previews, and agent workflows to improve uploads and a heavy browser editor while comparing multi-model quality through controlled experiments.',
    },
    {
      title: 'MachineMetrics MES — critical shop-floor product',
      description:
        'Always-on MES on an IoT + ERP platform: Waiting For Work (WFW), palletized machines, FAI, labor, and scheduling — live UIs that cannot stall mid-shift under bursty machine data.',
    },
    {
      title: 'Offshore oil & gas platform (RZX → Cognittiv)',
      description:
        'Built the core industrial platform end to end. It was selected for offshore deployment, later expanded as Cognittiv, and still runs in production.',
    },
  ],
  projects: [
    {
      id: 'promptdesk',
      name: 'PromptDesk',
      tagline: 'Guardrailed AI support',
      summary:
        'AI support demo with guardrails: bounded context, isolated demo sessions, screened outputs, structured logs, and health-checked async workers.',
      href: 'https://promptdesk.gflab.dev',
      repoHref: 'https://github.com/Guilheeeeeeerme/promptdesk',
    },
    {
      id: 'argus',
      name: 'Argus',
      tagline: 'Multimodal triage pipeline',
      summary:
        'Multimodal triage demo: camera ingestion, VLM processing, and operator-facing MFEs for company-scoped decisions.',
      href: 'https://app.argus.gflab.dev',
      repoHref: 'https://github.com/Guilheeeeeeerme/argus',
    },
    {
      id: 'concurseria',
      name: 'Concurseria',
      tagline: 'Eval-gated AI study content',
      summary:
        'AI study content workflow: Gemini/JEV decisions, asynchronous workers, and an Eval publish gate that blocks unapproved releases.',
      href: 'https://app.concurseria.gflab.dev',
      repoHref: 'https://github.com/Guilheeeeeeerme/quizzeira',
    },
  ],
  skills: [
    {
      label: 'Featured',
      value:
        'Observability-Driven Engineering, Evaluation-Driven Development, Agent Harnesses & Skills, Forward Deployment Engineering, Reversible Delivery, Distributed Systems',
    },
    {
      label: 'Agent Engineering',
      value:
        'Spec-Driven Development, Tool & Context Design, Fresh-Context Review, TDD, Human-in-the-Loop Guardrails',
    },
    {
      label: 'Knowledge Systems',
      value: 'ADRs, Domain Modeling, Runbooks, Obsidian, Repository Context',
    },
    {
      label: 'Experimentation & Operations',
      value:
        'PostHog, Sentry, Grafana, Datadog, Ephemeral Previews, Feature Flags, Slack Integrations',
    },
    {
      label: 'AI Systems',
      value:
        'Gemini, OpenRouter, Multi-Model Evals, VLM Pipelines, Cost/Quality Analysis, Tenant Isolation',
    },
    {
      label: 'Languages',
      value: 'JavaScript, TypeScript, Java, Python, C#/.NET',
    },
    {
      label: 'Frontend',
      value:
        'React, Angular, Redux, NgRx, Micro Frontends, Virtualization, OnPush / memoized renders',
    },
    {
      label: 'Backend',
      value:
        'Node.js, NestJS, Express, Fastify, FastAPI, .NET Core, REST, GraphQL, Hasura, Keycloak',
    },
    {
      label: 'Data & Messaging',
      value:
        'MySQL, PostgreSQL (RLS), Redis, RabbitMQ, Amazon SQS, NATS, BullMQ, WebSockets',
    },
    {
      label: 'Infra',
      value:
        'Docker, Git, AWS, Azure, GitHub Actions, MinIO, Workers, Supabase, Trigger.dev',
    },
    {
      label: 'Architecture',
      value: 'DDD, Event-Driven Architecture, Microservices, Distributed Systems, MES',
    },
  ],
  skillsKeywords:
    'Observability-Driven Engineering, Evaluation-Driven Development, Agent Harnesses & Skills, Forward Deployment Engineering, Reversible Delivery, Distributed Systems, Spec-Driven Development, Tool & Context Design, Fresh-Context Review, TDD, Human-in-the-Loop Guardrails, ADRs, Domain Modeling, Runbooks, Obsidian, Repository Context, PostHog, Sentry, Grafana, Datadog, Ephemeral Previews, Feature Flags, Slack Integrations, Gemini, OpenRouter, Multi-Model Evals, VLM Pipelines, Cost/Quality Analysis, Tenant Isolation, TypeScript, React, Angular, Node.js, NestJS, LLM Systems, Microservices, JavaScript, Java, Python, C#, .NET, Redux, NgRx, Micro Frontends, Express, Fastify, FastAPI, GraphQL, Hasura, Keycloak, MySQL, PostgreSQL, Redis, RabbitMQ, Amazon SQS, NATS, BullMQ, WebSockets, Docker, AWS, Azure, GitHub Actions, Supabase, Trigger.dev, Domain-Driven Design, Event-Driven Architecture, Manufacturing Execution Systems, MES, VLM, OWASP LLM Top 10, Claude, Cursor, OpenCode, Software Engineer',
  experience: [
    {
      id: 'toptal',
      company: 'Toptal',
      title: 'Software Engineer · FDE & AI Systems',
      dates: 'Sep 2026 – Present',
      printHighlights: [
        'Built product-wide observability — telemetry, error tracking, and operational metrics — to establish baselines and acceptance criteria before any behavior change.',
        'Improved upload reliability on desktop and mobile through instrumentation and repeated Android staging simulations, letting observed failures guide each change.',
        'Measured and optimized a heavy browser editor across representative project sizes, turning browser performance signals into focused rendering and loading improvements.',
        'Ran Gemini/OpenRouter batch comparisons of model quality and cost, with repeatable evaluation inputs guiding model selection.',
        'Delivered controlled experiments through ephemeral previews, feature flags, and spec-driven agent workflows, so every change stays reviewable and reversible.',
      ],
      extendedHighlights: [
        'Kept durable context, reusable agent skills, and independent fresh-context review; evidence captured with each change made implementation decisions auditable and repeatable.',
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
      dates: 'Apr 2024 – Aug 2026',
      printHighlights: [
        'Delivered a React MES for CNC operators on a high-volume IoT + ERP platform, with features that map how shops schedule, execute, and recover work mid-shift.',
        'Shipped Waiting For Work, palletized machines, FAI, labor reporting, part counting, scheduling, and ETTC across ERP-driven, labor-based, and legacy production models.',
        'Hardened 24/7 shop-floor UIs with WebSockets, web workers, Redux-style state, and microservice middleware that isolates telemetry ingest from domain rules and presentation.',
        'Kept live grids usable under bursty machine events with list virtualization and memoized selective re-renders, avoiding full-tree refreshes on every update.',
        'Owned APIs, migrations, and production incidents end to end, and drove spec-driven development with agent orchestration so product intent stayed explicit under manufacturing constraints.',
        'Bridged ERP intent and machine reality, keeping idle time, pallet queues, first-article checks, and labor coherent for operators mid-shift.',
      ],
      extendedHighlights: [
        'PRDs and specs drive parallel worktrees and subagent review, so event flows, migrations, and failure modes are settled before code volume grows.',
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
      dates: 'Jul 2021 – Apr 2024',
      printHighlights: [
        'At Mariner, optimized always-on Angular shop-floor apps so continuous industrial telemetry never froze operator screens during peak load.',
        'Cut render storms with CDK-style virtual scrolling, OnPush change detection, WebSockets, workers, and NgRx; middleware kept ingest pipelines out of the UI process.',
        'At Creed, led the Keycloak SSO migration and a super-app navigation layer, letting multiple Angular/React MFEs share one identity boundary without breaking product switching.',
        'Delivered NestJS services and Dockerized platform components with inventory, logistics, and operations stakeholders who needed stable day-to-day industrial tooling.',
        'Treated shop-floor latency as a production risk: jank reads as lost floor trust, and SSO and MFE tenancy had to agree for the suite to feel unified.',
      ],
      extendedHighlights: [
        'Creed tenure Nov 2022 – Apr 2024; Mariner Jul 2021 – Nov 2022 — consecutive industrial and enterprise delivery.',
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
        'Led a banking microservices platform linking dozens of transit recharge providers while meeting financial compliance and audit expectations.',
        'Homologated a POS from scratch and integrated banking and payment partners under pandemic deadline pressure without relaxing security gates.',
        'Mentored engineers and turned customer payment workflows into shippable C#/.NET and Angular releases with clear ownership boundaries.',
        'Treated provider outages, POS homologation, and banking rules as the product itself, not side chores around the API.',
      ],
      extendedHighlights: [
        'Stack emphasis: event-driven integrations with RabbitMQ across AWS-hosted services.',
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
      dates: 'Jan 2016 – Dec 2018',
      printHighlights: [
        'Owned the full industrial product — Angular/React operator UIs and backend services for real-time offshore operational data — from domain model through deploy.',
        'Designed 24/7 surfaces with WebSockets, workers, shared state, and microservice middleware so ingest spikes could not stall the control UI.',
        'Kept live operational grids usable with list virtualization and OnPush / memoized rendering under continuous field updates.',
        'Shipped a platform selected for offshore oil and gas, later expanded as Cognittiv and still running; I continued as consultant after the transition.',
      ],
      extendedHighlights: [
        'Prioritized trustworthy live state for offshore operators over feature count.',
        'Grew from intern to technical lead, owning the core platform.',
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
      dates: 'May 2015 – Aug 2015',
      printHighlights: [
        'Built ISO-compliant hybrid mobile apps for internal utility operations during a summer internship in Regina, Saskatchewan, Canada.',
        'Delivered Cordova and JavaScript clients used by field and office staff for day-to-day utility workflows under ISO process constraints.',
        'Collaborated with Canadian utility stakeholders to ship usable tools in a single summer term without sacrificing process compliance.',
      ],
      extendedHighlights: [
        'Internal utility tools succeed when workflows are process-compliant and trustworthy for field staff; polish is secondary.',
      ],
      technologies: ['Apache Cordova', 'jQuery', 'JavaScript', 'HTML/CSS'],
    },
  ],
  education: [
    {
      degree: 'MBA in Software Engineering with AI',
      school: 'Faculdade Full Cycle de Tecnologia (FCTECH), Brazil',
      dates: '2026 – present',
    },
    {
      degree: "Master's Candidate — Computer Science & Technology (incomplete)",
      school: 'Federal University of Itajubá (UNIFEI), Brazil',
      dates: '2019 – 2021',
      note: 'Research discontinued due to project termination; plans to resume.',
    },
    {
      degree: 'Bachelor of Information Systems',
      school: 'Federal University of Itajubá (UNIFEI), Brazil',
      dates: '2011 – 2016',
    },
    {
      degree: 'Computer Science Exchange Program',
      school: 'University of Regina, Canada',
      dates: '2014',
    },
  ],
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Portuguese', level: 'Native' },
  ],
  meta: {
    title: 'Guilherme Ferreira — Software Engineer · Agent-Ready Systems',
    description:
      'Guilherme Ferreira — software engineer building observable, measurable, agent-ready systems through forward deployment engineering, evals, and full-stack architecture.',
    siteUrl: 'https://guilheeeeeeerme.github.io/resume/',
  },
}
