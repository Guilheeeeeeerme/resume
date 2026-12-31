import { readFileSync } from 'node:fs'

const resumeSource = readFileSync(
  new URL('../src/data/resume.ts', import.meta.url),
  'utf8',
)
const engineeringApproachSource = readOptionalSource(
  '../docs/ENGINEERING_APPROACH.md',
)
const engineeringApproachComponentSource = readOptionalSource(
  '../src/components/EngineeringApproach.tsx',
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

function readOptionalSource(relativePath) {
  try {
    return readFileSync(new URL(relativePath, import.meta.url), 'utf8')
  } catch (error) {
    if (error?.code === 'ENOENT') return ''
    throw error
  }
}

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

function entrySource(id) {
  const marker = `id: '${id}'`
  const start = resumeSource.indexOf(marker)

  if (start === -1) return ''

  const nextEntry = resumeSource.indexOf('\n    {', start + marker.length)
  return resumeSource.slice(start, nextEntry === -1 ? undefined : nextEntry)
}

const requiredContent = [
  'Software Engineer · Agent-Ready Systems',
  'Software Engineer · FDE & AI Systems',
  'Sep 2026 – Present',
  'Apr 2024 – Aug 2026',
  'https://promptdesk.gflab.dev',
  'Concurseria',
  'https://app.concurseria.ferredemo.dev',
  'Software engineer with 10+ years building distributed systems across manufacturing, financial services, and real-time operations. Since 2025, I have focused on making applications observable and measurable so humans and AI agents can understand and change them safely. I build production telemetry, reproducible evals, agent harnesses, and reversible delivery workflows around existing products, using forward deployment engineering to turn ambiguous problems into measured experiments and verified improvements.',
]

for (const expected of requiredContent) {
  assertIncludes(resumeSource, expected)
}

assertExcludes(
  resumeSource,
  'Software Engineer · AI Systems & Spec-Driven Delivery',
)
assertExcludes(
  entrySource('machinemetrics'),
  'Apr 2024 – Present',
  'MachineMetrics entry',
)
assertExcludes(resumeSource, '50%')
assertExcludes(
  entrySource('toptal'),
  'confidential client',
  'Toptal entry',
)
assertExcludes(entrySource('argus'), 'offline eval', 'Argus project entry')
assertExcludes(
  entrySource('argus'),
  'verified live provider',
  'Argus project entry',
)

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

const workflowReferences = [
  'Elephant-Goldfish Model',
  'Superpowers',
  'Matt Pocock Skills',
  'Obsidian',
  'Slack',
]

for (const reference of workflowReferences) {
  assertIncludes(engineeringApproachSource, reference, 'engineering approach')
}

for (const plugin of workflowReferences.slice(0, 3)) {
  assertExcludes(resumeSource, plugin, 'resume')
}

assertIncludes(
  engineeringApproachComponentSource,
  '../../docs/ENGINEERING_APPROACH.md?raw',
  'EngineeringApproach component',
)
assertIncludes(
  engineeringApproachComponentSource,
  'ReactMarkdown',
  'EngineeringApproach component',
)
assertIncludes(
  engineeringApproachComponentSource,
  'className="engineering-approach screen-only"',
  'EngineeringApproach component',
)
assertIncludes(
  engineeringApproachComponentSource,
  'aria-label="Engineering Approach"',
  'EngineeringApproach component',
)
assertIncludes(
  engineeringApproachComponentSource,
  "h1: 'h2'",
  'EngineeringApproach component',
)
assertIncludes(
  engineeringApproachComponentSource,
  "h2: 'h3'",
  'EngineeringApproach component',
)
assertIncludes(appSource, '<EngineeringApproach />', 'App')

const canonicalFileMap = [
  'src/data/resume.ts',
  'docs/ENGINEERING_APPROACH.md',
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
  'Próxima sessão de design visual',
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
