import { readFileSync } from 'node:fs'

function readOptionalSource(relativePath) {
  try {
    return readFileSync(new URL(relativePath, import.meta.url), 'utf8')
  } catch (error) {
    if (error?.code === 'ENOENT') return ''
    throw error
  }
}

const resumeEnSource = readOptionalSource('../src/data/resume.en.ts')
const resumePtSource = readOptionalSource('../src/data/resume.pt.ts')
const engineeringApproachSource = readOptionalSource(
  '../docs/ENGINEERING_APPROACH.md',
)
const engineeringApproachPtSource = readOptionalSource(
  '../docs/ENGINEERING_APPROACH.pt-BR.md',
)
const approachSectionSource = readOptionalSource(
  '../src/components/ApproachSection.tsx',
)
const appSource = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')
const readmeSource = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
const startHereSource = readFileSync(
  new URL('../START_HERE.md', import.meta.url),
  'utf8',
)
const outsourcingPlatformsSource = readFileSync(
  new URL('../OUTSOURCING_PLATFORMS.md', import.meta.url),
  'utf8',
)
const failures = []

function normalizeWhitespace(value) {
  return value.replace(/\s+/g, ' ').trim()
}

function assertIncludes(actual, expected, label = 'resume') {
  if (!normalizeWhitespace(actual).includes(normalizeWhitespace(expected))) {
    failures.push(`Missing required content in ${label}: ${expected}`)
  }
}

function assertExcludes(actual, forbidden, label = 'resume') {
  if (normalizeWhitespace(actual).includes(normalizeWhitespace(forbidden))) {
    failures.push(`Forbidden content in ${label}: ${forbidden}`)
  }
}

function assertExcludesPattern(actual, forbidden, label, description) {
  if (forbidden.test(actual)) {
    failures.push(`Forbidden content in ${label}: ${description}`)
  }
}

function entrySource(id, source) {
  const marker = `id: '${id}'`
  const start = source.indexOf(marker)

  if (start === -1) return ''

  const nextEntry = source.indexOf('\n    {', start + marker.length)
  return source.slice(start, nextEntry === -1 ? undefined : nextEntry)
}

const experienceIds = [
  'toptal',
  'machinemetrics',
  'creed-mariner',
  'b2ml',
  'rzx',
  'saskpower',
]

const jobTitles = [
  'Software Engineer · FDE & AI Systems',
  'Full Stack Software Engineer',
  'Software Engineer / Consultant',
  'Full Stack Software Engineer / Technical Lead',
  'Software Developer Intern',
]

const projectUrls = [
  'https://promptdesk.gflab.dev',
  'https://app.argus.gflab.dev',
  'https://app.concurseria.gflab.dev',
]

const projectRepoUrls = [
  'https://github.com/Guilheeeeeeerme/promptdesk',
  'https://github.com/Guilheeeeeeerme/argus',
  'https://github.com/Guilheeeeeeerme/quizzeira',
]

const contactStrings = [
  '+55 35 98869-5696',
  'tel:+5535988695696',
  'guilhermesin2011@gmail.com',
  'mailto:guilhermesin2011@gmail.com',
]

const workflowReferences = [
  'Elephant-Goldfish Model',
  'Superpowers',
  'Matt Pocock Skills',
  'Obsidian',
  'Slack',
]

const languageChecks = [
  {
    file: 'src/data/resume.en.ts',
    source: resumeEnSource,
    location: 'Brazil',
    toptalDates: 'Sep 2026 – Present',
    machineMetricsDates: 'Apr 2024 – Aug 2026',
    summary:
      'Software engineer with 10+ years building distributed systems for manufacturing, financial services, and real-time operations. Since 2025, my focus is making applications observable and measurable, so both humans and AI agents can understand them and change them safely. Around existing products, I build production telemetry, reproducible evals, agent harnesses, and reversible delivery workflows. I use forward deployment engineering to turn ambiguous problems into measured experiments and verified improvements.',
    degrees: [
      'MBA in Software Engineering with AI',
      "Master's Candidate — Computer Science & Technology (incomplete)",
      'Bachelor of Information Systems',
      'Computer Science Exchange Program',
    ],
    languageEntries: [
      "name: 'English', level: 'Fluent'",
      "name: 'Portuguese', level: 'Native'",
    ],
    argusCameraKeyword: 'camera ingestion',
  },
  {
    file: 'src/data/resume.pt.ts',
    source: resumePtSource,
    location: 'Brasil',
    toptalDates: 'Set 2026 – Atual',
    machineMetricsDates: 'Abr 2024 – Ago 2026',
    summary:
      'Engenheiro de software com mais de 10 anos construindo sistemas distribuídos para manufatura, serviços financeiros e operações em tempo real. Desde 2025, meu foco é tornar aplicações observáveis e mensuráveis, para que pessoas e agentes de IA possam entendê-las e modificá-las com segurança. Ao redor de produtos existentes, construo telemetria de produção, evals reproduzíveis, harnesses de agentes e workflows de entrega reversível. Uso forward deployment engineering para transformar problemas ambíguos em experimentos medidos e melhorias verificadas.',
    degrees: [
      'MBA em Engenharia de Software com IA',
      'Mestrando — Ciência da Computação e Tecnologia (incompleto)',
      'Bacharelado em Sistemas de Informação',
      'Programa de Intercâmbio em Ciência da Computação',
    ],
    languageEntries: [
      "name: 'Inglês', level: 'Fluente'",
      "name: 'Português', level: 'Nativo'",
    ],
    argusCameraKeyword: 'ingestão de câmeras',
  },
]

for (const check of languageChecks) {
  const { file, source } = check

  if (!source) {
    failures.push(`Missing data file: ${file}`)
    continue
  }

  assertIncludes(source, 'Software Engineer · Agent-Ready Systems', file)
  assertIncludes(source, check.location, file)
  assertIncludes(source, check.toptalDates, file)
  assertIncludes(source, check.machineMetricsDates, file)
  assertIncludes(source, check.summary, file)

  for (const title of jobTitles) {
    assertIncludes(source, title, file)
  }

  for (const id of experienceIds) {
    assertIncludes(source, `id: '${id}'`, file)
  }

  for (const name of ['PromptDesk', 'Argus', 'Concurseria']) {
    assertIncludes(source, name, file)
  }

  for (const url of [...projectUrls, ...projectRepoUrls]) {
    assertIncludes(source, url, file)
  }

  for (const degree of check.degrees) {
    assertIncludes(source, degree, file)
  }

  assertIncludes(source, 'Faculdade Full Cycle de Tecnologia (FCTECH)', file)
  assertIncludes(source, 'University of Regina', file)
  const unifeiCount =
    source.split('Federal University of Itajubá (UNIFEI)').length - 1
  if (unifeiCount < 2) {
    failures.push(
      `Missing required content in ${file}: two Federal University of Itajubá (UNIFEI) entries (found ${unifeiCount})`,
    )
  }

  for (const entry of check.languageEntries) {
    assertIncludes(source, entry, file)
  }

  for (const value of contactStrings) {
    assertIncludes(source, value, file)
  }

  // Capability keywords that must survive per project (review §0.4 / §6).
  const promptdesk = entrySource('promptdesk', source)
  for (const keyword of ['bounded context', 'screened outputs', 'health-checked']) {
    assertIncludes(promptdesk, keyword, `${file} PromptDesk entry`)
  }
  const argus = entrySource('argus', source)
  for (const keyword of [check.argusCameraKeyword, 'VLM']) {
    assertIncludes(argus, keyword, `${file} Argus entry`)
  }
  assertIncludes(
    entrySource('concurseria', source),
    'Eval publish gate',
    `${file} Concurseria entry`,
  )

  // All current exclusions apply to both language files.
  assertExcludes(
    source,
    'Software Engineer · AI Systems & Spec-Driven Delivery',
    file,
  )
  assertExcludes(source, '50%', file)
  assertExcludesPattern(source, /\bcontract\b/i, file, 'employment-type qualifier')
  assertExcludesPattern(source, /\bfreelance\b/i, file, 'employment-type qualifier')
  assertExcludes(
    entrySource('machinemetrics', source),
    'Apr 2024 – Present',
    `${file} MachineMetrics entry`,
  )
  assertExcludes(
    entrySource('machinemetrics', source),
    'Abr 2024 – Atual',
    `${file} MachineMetrics entry`,
  )
  assertExcludes(
    entrySource('toptal', source),
    'confidential client',
    `${file} Toptal entry`,
  )
  assertExcludes(argus, 'offline eval', `${file} Argus entry`)
  assertExcludes(argus, 'verified live provider', `${file} Argus entry`)

  for (const plugin of workflowReferences.slice(0, 3)) {
    assertExcludes(source, plugin, file)
  }
}

const requiredPillarHeadings = [
  'Instrument before changing',
  'Make experimentation cheap and reversible',
  'Build harnesses, not just prompts',
  'Verify independently',
  'Make system knowledge durable and accessible',
]

for (const heading of requiredPillarHeadings) {
  assertIncludes(
    engineeringApproachSource,
    `## ${heading}`,
    'engineering approach',
  )
}

for (const reference of workflowReferences) {
  assertIncludes(engineeringApproachSource, reference, 'engineering approach')
}

const requiredPtPillarHeadings = [
  'Instrumentar antes de mudar',
  'Tornar a experimentação barata e reversível',
  'Construir harnesses, não apenas prompts',
  'Verificar de forma independente',
  'Tornar o conhecimento do sistema durável e acessível',
]

if (!engineeringApproachPtSource) {
  failures.push('Missing data file: docs/ENGINEERING_APPROACH.pt-BR.md')
} else {
  for (const heading of requiredPtPillarHeadings) {
    assertIncludes(
      engineeringApproachPtSource,
      `## ${heading}`,
      'engineering approach pt-BR',
    )
  }

  for (const reference of workflowReferences) {
    assertIncludes(
      engineeringApproachPtSource,
      reference,
      'engineering approach pt-BR',
    )
  }
}

// ApproachSection consumes BOTH canonical Markdowns directly (EN + PT).
assertIncludes(
  approachSectionSource,
  '../../docs/ENGINEERING_APPROACH.md?raw',
  'ApproachSection component',
)
assertIncludes(
  approachSectionSource,
  '../../docs/ENGINEERING_APPROACH.pt-BR.md?raw',
  'ApproachSection component',
)
assertIncludes(
  approachSectionSource,
  'ReactMarkdown',
  'ApproachSection component',
)
assertIncludes(
  approachSectionSource,
  'className="engineering-approach screen-only"',
  'ApproachSection component',
)
assertIncludes(
  approachSectionSource,
  'aria-label={ui[lang].sections.approach}',
  'ApproachSection component',
)
assertIncludes(
  approachSectionSource,
  'const headingComponents = { h1: SectionTitle, h2: PillarHeading }',
  'ApproachSection component',
)
assertIncludes(
  approachSectionSource,
  'components={headingComponents}',
  'ApproachSection component',
)
// The renderers must actually demote h1→h2 and h2→h3 (no dead mapping).
assertIncludes(
  approachSectionSource,
  '<h2 className="section-title">{children}</h2>',
  'ApproachSection component',
)
assertIncludes(
  approachSectionSource,
  '<h3 id={slugify(textOf(children))}>{children}</h3>',
  'ApproachSection component',
)
assertIncludes(appSource, '<ApproachSection', 'App')

// Formal independent print document (spec §8): App renders PrintDocument in
// the active language; the component is print-only and never renders the
// Engineering Approach.
const printDocumentSource = readOptionalSource(
  '../src/components/PrintDocument.tsx',
)
assertIncludes(appSource, '<PrintDocument', 'App')
assertIncludes(appSource, 'resume={resumes[lang]}', 'App PrintDocument wiring')
assertIncludes(
  printDocumentSource,
  'className="print-document print-only"',
  'PrintDocument component',
)
assertExcludes(printDocumentSource, 'ApproachSection', 'PrintDocument component')
assertExcludes(
  printDocumentSource,
  'ENGINEERING_APPROACH',
  'PrintDocument component',
)
assertExcludes(
  printDocumentSource,
  'engineering-approach',
  'PrintDocument component',
)

// Direct reading: no fact is screen-only anymore (Regina exchange included).
assertExcludes(resumeEnSource, 'screenOnly: true', 'resume.en.ts')
assertExcludes(resumePtSource, 'screenOnly: true', 'resume.pt.ts')

// index.html must carry the approved EN meta values (resume.meta) verbatim.
const indexHtmlSource = readFileSync(
  new URL('../index.html', import.meta.url),
  'utf8',
)

const approvedMetaTitle =
  'Guilherme Ferreira — Software Engineer · Agent-Ready Systems'
const approvedMetaDescription =
  'Guilherme Ferreira — software engineer building observable, measurable, agent-ready systems through forward deployment engineering, evals, and full-stack architecture.'

assertIncludes(resumeEnSource, approvedMetaTitle, 'resume.en.ts meta')
assertIncludes(resumeEnSource, approvedMetaDescription, 'resume.en.ts meta')

function metaContent(html, attribute, value) {
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${value}"\\s+content="([^"]*)"`,
  )
  const match = html.match(pattern)
  return match ? normalizeWhitespace(match[1]) : null
}

const titleMatch = indexHtmlSource.match(/<title>([\s\S]*?)<\/title>/)
const titleText = titleMatch ? normalizeWhitespace(titleMatch[1]) : ''

if (titleText !== approvedMetaTitle) {
  failures.push(
    `index.html <title> must equal approved meta title: ${approvedMetaTitle} (found: ${titleText || 'missing'})`,
  )
}
assertExcludes(titleText, 'AI Systems', 'index.html <title>')

const metaDescription = metaContent(indexHtmlSource, 'name', 'description')
if (metaDescription !== approvedMetaDescription) {
  failures.push(
    `index.html meta description must equal approved meta description (found: ${metaDescription ?? 'missing'})`,
  )
}

const ogTitle = metaContent(indexHtmlSource, 'property', 'og:title')
if (ogTitle !== approvedMetaTitle) {
  failures.push(
    `index.html og:title must equal approved meta title (found: ${ogTitle ?? 'missing'})`,
  )
}

const ogDescription = metaContent(indexHtmlSource, 'property', 'og:description')
if (ogDescription !== approvedMetaDescription) {
  failures.push(
    `index.html og:description must equal approved meta description (found: ${ogDescription ?? 'missing'})`,
  )
}

const canonicalFileMap = [
  'src/data/resume.ts',
  'src/data/resume.en.ts',
  'src/data/resume.pt.ts',
  'docs/ENGINEERING_APPROACH.md',
  'docs/ENGINEERING_APPROACH.pt-BR.md',
  'docs/PROFILE_DECISIONS.md',
  'START_HERE.md',
  'RESUME_CLARIFICATIONS.md',
  'OUTSOURCING_PLATFORMS.md',
  'README.md',
]

for (const filePath of canonicalFileMap) {
  assertIncludes(readmeSource, filePath, 'README canonical file map')
}

const currentStateReferences = [
  'Estado público atual',
  'https://guilheeeeeeerme.github.io/resume/',
  'docs/PROFILE_DECISIONS.md',
  'docs/ENGINEERING_APPROACH.md',
  'npm run content:test',
  'npm run screen:test',
  'Próximos passos',
  'release preparado, aguardando revisão final e publicação',
]

for (const reference of currentStateReferences) {
  assertIncludes(startHereSource, reference, 'START_HERE current state')
}

const staleOperationalPatterns = [
  [/Last session:\s*2026-08-19/i, 'Last session: 2026-08-19'],
  [/Account created\?/i, 'Account created?'],
  [/Human intervention/i, 'Human intervention'],
  [/Jobs applied/i, 'Jobs applied'],
  [/\brates?\b/i, 'platform rate field'],
  [
    /(?:\$|USD|BRL|€|£)\s*\d[\d.,]*(?:\s*[–—-]\s*(?:\$|USD|BRL|€|£)?\s*\d[\d.,]*)?\s*\/\s*(?:hr|hour|mo|month|m[eê]s|ano|year)\b/i,
    'platform rate amount',
  ],
]

for (const [label, source] of [
  ['START_HERE.md', startHereSource],
  ['OUTSOURCING_PLATFORMS.md', outsourcingPlatformsSource],
]) {
  for (const [pattern, description] of staleOperationalPatterns) {
    assertExcludesPattern(source, pattern, label, description)
  }
}

if (failures.length > 0) {
  console.error(`Content validation failed:\n- ${failures.join('\n- ')}`)
  process.exitCode = 1
} else {
  console.log('Content validation passed.')
}
