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

async function runValidator(approachMarkup, { hideInPrint = true } = {}) {
  const printRule = hideInPrint
    ? '@media print { .engineering-approach { display: none !important; } }'
    : ''
  const html = `<!doctype html>
    <html><head><style>
      .resume { width: 600px; }
      .engineering-approach { padding: 16px; }
      ${printRule}
    </style></head><body>
      <main class="resume"><h1>Resume fixture</h1>${approachMarkup}</main>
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
      [validatorPath, '--format=a4'],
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
  const { status, report, output } = await runValidator('')
  assert.notEqual(status, 0, output)
  assert.equal(report.screenChecks?.engineeringApproachPresent, false)
  assert.equal(report.screenChecks?.engineeringApproachVisible, false)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, false)
  assert.equal(report.printChecks.engineeringApproachHidden, false)
  assert.equal(report.pass, false)
})

test('rejects an empty Engineering Approach section', async () => {
  const { status, report, output } = await runValidator(
    '<section class="engineering-approach">   </section>',
  )
  assert.notEqual(status, 0, output)
  assert.equal(report.screenChecks?.engineeringApproachPresent, true)
  assert.equal(report.screenChecks?.engineeringApproachVisible, true)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, false)
  assert.equal(report.printChecks.engineeringApproachHidden, true)
  assert.equal(report.pass, false)
})

test('rejects an Engineering Approach section hidden on screen', async () => {
  const { status, report, output } = await runValidator(
    '<section class="engineering-approach" style="display: none"><h2>Engineering Approach</h2><p>Content</p></section>',
  )
  assert.notEqual(status, 0, output)
  assert.equal(report.screenChecks?.engineeringApproachPresent, true)
  assert.equal(report.screenChecks?.engineeringApproachVisible, false)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, true)
  assert.equal(report.printChecks.engineeringApproachHidden, true)
  assert.equal(report.pass, false)
})

test('rejects an Engineering Approach section visible in print', async () => {
  const { status, report, output } = await runValidator(
    '<section class="engineering-approach"><h2>Engineering Approach</h2><p>Content</p></section>',
    { hideInPrint: false },
  )
  assert.notEqual(status, 0, output)
  assert.equal(report.screenChecks?.engineeringApproachVisible, true)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, true)
  assert.equal(report.printChecks.engineeringApproachHidden, false)
  assert.equal(report.pass, false)
})

test('accepts a visible nonempty Engineering Approach section hidden in print', async () => {
  const { status, report, output } = await runValidator(
    '<section class="engineering-approach"><h2>Engineering Approach</h2><p>Content</p></section>',
  )
  assert.equal(status, 0, output)
  assert.equal(report.screenChecks?.engineeringApproachPresent, true)
  assert.equal(report.screenChecks?.engineeringApproachVisible, true)
  assert.equal(report.screenChecks?.engineeringApproachHasContent, true)
  assert.equal(report.okScreenEngineeringApproach, true)
  assert.equal(report.printChecks.engineeringApproachHidden, true)
  assert.equal(report.pass, true)
})
