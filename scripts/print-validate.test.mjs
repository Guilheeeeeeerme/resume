import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const validatorPath = path.join(rootDir, 'scripts', 'print-validate.mjs')
const reportPath = path.join(rootDir, 'print-output', 'report.json')

// The validator derives completeness from the canonical EN data file; the
// fixture print document carries every literal from that file (a superset of
// the expectations), so completeness passes unless a test removes a fact.
const resumeSource = await readFile(
  new URL('../src/data/resume.en.ts', import.meta.url),
  'utf8',
)
const allLiterals = [...resumeSource.matchAll(/"([^"]*)"|'([^']*)'/g)].map(
  (m) => m[1] ?? m[2],
)

// Same extraction as the validator: the first EN pillar heading is the
// forbidden Approach text used by the leak fixture below.
const approachSource = await readFile(
  new URL('../docs/ENGINEERING_APPROACH.md', import.meta.url),
  'utf8',
)
const firstPillar = [...approachSource.matchAll(/^## (.+)$/gm)][0]?.[1].trim()
if (!firstPillar) throw new Error('Could not extract first Approach pillar')

const APPROACH =
  '<section class="engineering-approach"><h2>Engineering Approach</h2><p>Content</p></section>'

async function runValidator({
  approachMarkup = APPROACH,
  hideApproachInPrint = true,
  includePrintDocument = true,
  omitString = null,
  leakChrome = false,
  leakApproachText = false,
} = {}) {
  const printRule = `@media print {
    .screen-only${hideApproachInPrint ? ', .engineering-approach' : ''} {
      display: none !important;
    }
    .print-only { display: block !important; }
  }`
  let printText = allLiterals.join(' · ')
  if (omitString) printText = printText.split(omitString).join('')
  if (leakApproachText) printText += ` · ${firstPillar}`
  const printDocument = includePrintDocument
    ? `<div class="print-document print-only"><p>${printText}</p></div>`
    : ''
  const html = `<!doctype html>
    <html><head><style>
      .engineering-approach { padding: 16px; }
      .print-only { display: none; }
      ${printRule}
    </style></head><body>
      <header class="topbar${leakChrome ? '' : ' screen-only'}">Chrome</header>
      <main class="resume"><h1>Resume fixture</h1>${approachMarkup}</main>
      ${printDocument}
    </body></html>`
  const server = createServer((_request, response) => {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    response.end(html)
  })

  server.listen(0, '127.0.0.1')
  await once(server, 'listening')

  try {
    const address = server.address()
    assert(address && typeof address === 'object')
    const child = spawn(
      process.execPath,
      [validatorPath, '--format=a4', '--lang=en'],
      {
        cwd: rootDir,
        env: {
          ...process.env,
          PRINT_BASE_URL: `http://127.0.0.1:${address.port}/`,
        },
      },
    )
    let stdout = ''
    let stderr = ''
    child.stdout.setEncoding('utf8')
    child.stderr.setEncoding('utf8')
    child.stdout.on('data', (chunk) => {
      stdout += chunk
    })
    child.stderr.on('data', (chunk) => {
      stderr += chunk
    })
    const [status] = await once(child, 'exit')
    const [report] = JSON.parse(await readFile(reportPath, 'utf8'))
    return { status, report, output: `${stdout}\n${stderr}` }
  } finally {
    server.close()
    await once(server, 'close')
  }
}

test('rejects a missing Engineering Approach section', async () => {
  const { status, report, output } = await runValidator({ approachMarkup: '' })
  assert.notEqual(status, 0, output)
  assert.equal(report.screenChecks?.engineeringApproachPresent, false)
  assert.equal(report.screenChecks?.engineeringApproachVisible, false)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, false)
  assert.equal(report.printChecks.engineeringApproachHidden, false)
  assert.equal(report.pass, false)
})

test('rejects an empty Engineering Approach section', async () => {
  const { status, report, output } = await runValidator({
    approachMarkup: '<section class="engineering-approach">   </section>',
  })
  assert.notEqual(status, 0, output)
  assert.equal(report.screenChecks?.engineeringApproachPresent, true)
  assert.equal(report.screenChecks?.engineeringApproachVisible, true)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, false)
  assert.equal(report.printChecks.engineeringApproachHidden, true)
  assert.equal(report.pass, false)
})

test('rejects an Engineering Approach section hidden on screen', async () => {
  const { status, report, output } = await runValidator({
    approachMarkup:
      '<section class="engineering-approach" style="display: none"><h2>Engineering Approach</h2><p>Content</p></section>',
  })
  assert.notEqual(status, 0, output)
  assert.equal(report.screenChecks?.engineeringApproachPresent, true)
  assert.equal(report.screenChecks?.engineeringApproachVisible, false)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, true)
  assert.equal(report.printChecks.engineeringApproachHidden, true)
  assert.equal(report.pass, false)
})

test('rejects an Engineering Approach section visible in print', async () => {
  const { status, report, output } = await runValidator({
    hideApproachInPrint: false,
  })
  assert.notEqual(status, 0, output)
  assert.equal(report.screenChecks?.engineeringApproachVisible, true)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, true)
  assert.equal(report.printChecks.engineeringApproachHidden, false)
  assert.equal(report.pass, false)
})

test('rejects a missing print document', async () => {
  const { status, report, output } = await runValidator({
    includePrintDocument: false,
  })
  assert.notEqual(status, 0, output)
  assert.equal(report.printChecks.printDocumentVisible, false)
  assert.equal(report.okCompleteness, false)
  assert.equal(report.pass, false)
})

test('rejects an incomplete print document (missing company)', async () => {
  const { status, report, output } = await runValidator({
    omitString: 'SaskPower',
  })
  assert.notEqual(status, 0, output)
  assert.equal(report.printChecks.printDocumentVisible, true)
  assert.equal(report.okCompleteness, false)
  assert.ok(report.missingStrings.includes('SaskPower'), output)
  assert.equal(report.pass, false)
})

test('rejects screen chrome leaking into print', async () => {
  const { status, report, output } = await runValidator({ leakChrome: true })
  assert.notEqual(status, 0, output)
  assert.equal(report.printChecks.chromeHidden, false)
  assert.equal(report.printChecks.chromeDetails['.topbar'], false)
  assert.equal(report.pass, false)
})

test('rejects Engineering Approach text leaked into the print document', async () => {
  const { status, report, output } = await runValidator({
    leakApproachText: true,
  })
  assert.notEqual(status, 0, output)
  // The screen Approach section is still hidden in print; the leak is the
  // pillar text inside the print document itself.
  assert.equal(report.printChecks.printDocumentVisible, true)
  assert.equal(report.printChecks.engineeringApproachHidden, true)
  assert.equal(report.approachAbsent, false)
  assert.equal(report.okCompleteness, false)
  assert.equal(report.pass, false)
})

test('accepts a complete formal print document with chrome and Approach hidden', async () => {
  const { status, report, output } = await runValidator()
  assert.equal(status, 0, output)
  assert.equal(report.format, 'a4')
  assert.equal(report.lang, 'en')
  assert.equal(report.screenChecks?.engineeringApproachPresent, true)
  assert.equal(report.screenChecks?.engineeringApproachVisible, true)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, true)
  assert.equal(report.screenChecks?.printDocumentHiddenOnScreen, true)
  assert.equal(report.okScreen, true)
  assert.equal(report.printChecks.chromeHidden, true)
  assert.equal(report.printChecks.engineeringApproachHidden, true)
  assert.equal(report.printChecks.printDocumentVisible, true)
  assert.equal(report.printChecks.overflowX, false)
  assert.equal(report.okCompleteness, true)
  assert.deepEqual(report.missingStrings, [])
  assert.equal(report.approachAbsent, true)
  assert.ok(report.pageCount >= 1, output)
  assert.equal(report.okPages, true)
  assert.equal(report.pass, true)
})
