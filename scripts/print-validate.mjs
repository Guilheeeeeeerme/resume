/**
 * Print validation for the formal independent document (spec §8).
 * Validates 2 languages (en, pt via ?lang=) × 2 formats (a4, letter):
 * screen checks, print chrome/Approach hiding, .print-document visibility,
 * no horizontal overflow, content completeness, and pageCount ≥ 1.
 *
 * Usage:
 *   node scripts/print-validate.mjs                     # both formats, both langs
 *   node scripts/print-validate.mjs --format=a4
 *   node scripts/print-validate.mjs --format=letter --lang=pt
 *
 * Expects a preview server at PRINT_BASE_URL (default http://127.0.0.1:4173/resume/).
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { isPrintPageCountAllowed } from './print-page-count.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '..', 'print-output')

const FORMATS = {
  a4: { name: 'a4', width: '210mm', height: '297mm' },
  letter: { name: 'letter', width: '8.5in', height: '11in' },
}
const LANGS = ['en', 'pt']

function parseFlag(argv, flag, allowed, label) {
  const raw = argv.find((a) => a.startsWith(`${flag}=`))
  if (!raw) return allowed
  const value = raw.split('=')[1]
  if (!allowed.includes(value)) {
    throw new Error(`Unknown ${label}: ${value}. Use ${allowed.join(' or ')}.`)
  }
  return [value]
}

// ── Completeness expectations, derived from the canonical factual sources ──
// Every fact rendered by PrintDocument must survive into the print DOM.

function region(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker)
  if (start === -1) return ''
  const from = start + startMarker.length
  const end = endMarker ? source.indexOf(endMarker, from) : -1
  return source.slice(from, end === -1 ? undefined : end)
}

// All single-line string literals (double-quoted first so apostrophes inside
// double-quoted strings, e.g. "Master's Candidate", stay intact).
function literalsIn(source) {
  return [...source.matchAll(/"([^"]*)"|'([^']*)'/g)].map((m) => m[1] ?? m[2])
}

function withoutIds(source) {
  return source.replace(/id: '[^']*'/g, '')
}

// Per-region vacuity guard: a drifted/missing marker must fail loudly naming
// the region and language, before any browser check runs (the global count
// guard alone could miss a single region silently dropping its facts).
function requiredRegion(source, lang, label, startMarker, endMarker) {
  const value = region(source, startMarker, endMarker)
  if (!value.trim()) {
    throw new Error(
      `Completeness region broke for ${lang}: ${label} (${startMarker} … ${endMarker}) is empty`,
    )
  }
  return value
}

async function expectationsFor(lang) {
  const source = await readFile(
    new URL(`../src/data/resume.${lang}.ts`, import.meta.url),
    'utf8',
  )
  const approachSource = await readFile(
    new URL(
      lang === 'pt'
        ? '../docs/ENGINEERING_APPROACH.pt-BR.md'
        : '../docs/ENGINEERING_APPROACH.md',
      import.meta.url,
    ),
    'utf8',
  )

  const expected = [
    ...literalsIn(
      requiredRegion(source, lang, 'summary', 'summary:', 'mostAmazing:'),
    ),
    ...literalsIn(
      requiredRegion(
        source,
        lang,
        'mostAmazing',
        'mostAmazing:',
        'keyAchievements: [',
      ),
    ),
    ...literalsIn(
      requiredRegion(
        source,
        lang,
        'keyAchievements',
        'keyAchievements: [',
        'projects: [',
      ),
    ),
    ...literalsIn(
      withoutIds(
        requiredRegion(source, lang, 'projects', 'projects: [', 'skills: ['),
      ),
    ),
    ...literalsIn(
      requiredRegion(source, lang, 'skills', 'skills: [', 'skillsKeywords:'),
    ),
    ...literalsIn(
      withoutIds(
        requiredRegion(
          source,
          lang,
          'experience',
          'experience: [',
          'education: [',
        ),
      ),
    ),
    ...literalsIn(
      requiredRegion(source, lang, 'education', 'education: [', 'languages: ['),
    ),
    ...literalsIn(
      requiredRegion(source, lang, 'languages', 'languages: [', 'meta: {'),
    ),
    // Contact labels only (hrefs like tel:/mailto: are not printed text).
    ...[
      ...requiredRegion(
        source,
        lang,
        'contact',
        'contact: [',
        'summary:',
      ).matchAll(/(?:label|printLabel): '([^']*)'/g),
    ].map((m) => m[1]),
    ...['name', 'headline', 'location'].map((key) => {
      const match = source.match(new RegExp(`^  ${key}: '([^']*)'`, 'm'))
      return match ? match[1] : ''
    }),
  ].filter(Boolean)

  // Guard against vacuous completeness: a broken extraction must fail loudly.
  if (expected.length < 100) {
    throw new Error(
      `Completeness extraction broke for ${lang}: only ${expected.length} strings`,
    )
  }

  // The Engineering Approach must NEVER appear in the print document.
  const firstPillar = [...approachSource.matchAll(/^## (.+)$/gm)][0]?.[1].trim()
  if (!firstPillar) {
    throw new Error(`Could not extract first Approach pillar for ${lang}`)
  }

  return { expected, forbiddenApproachHeading: firstPillar }
}

function normalizeWhitespace(value) {
  return value.replace(/\s+/g, ' ').trim()
}

async function validate(browser, baseUrl, formatKey, lang) {
  const format = FORMATS[formatKey]
  const { expected, forbiddenApproachHeading } = await expectationsFor(lang)
  const page = await browser.newPage()

  // Dark theme must not affect print ink.
  await page.addInitScript(() => {
    localStorage.setItem('resume-theme', 'dark')
  })

  await page.goto(`${baseUrl}?lang=${lang}`, { waitUntil: 'networkidle' })
  await page
    .waitForSelector('.print-document', { state: 'attached', timeout: 10000 })
    .catch(() => {})

  const screenChecks = await page.evaluate(() => {
    const engineeringApproach = document.querySelector('.engineering-approach')
    const printDocument = document.querySelector('.print-document')
    const approach = (() => {
      if (!engineeringApproach) {
        return {
          engineeringApproachPresent: false,
          engineeringApproachVisible: false,
          engineeringApproachHasContent: false,
          engineeringApproachTextLength: 0,
        }
      }
      const style = getComputedStyle(engineeringApproach)
      const rect = engineeringApproach.getBoundingClientRect()
      const textLength = engineeringApproach.textContent?.trim().length ?? 0
      return {
        engineeringApproachPresent: true,
        engineeringApproachVisible:
          style.display !== 'none' &&
          style.visibility === 'visible' &&
          Number(style.opacity) > 0 &&
          rect.width > 0 &&
          rect.height > 0,
        engineeringApproachHasContent: textLength > 0,
        engineeringApproachTextLength: textLength,
      }
    })()
    return {
      ...approach,
      printDocumentHiddenOnScreen:
        !printDocument || getComputedStyle(printDocument).display === 'none',
    }
  })

  const pdfPath = path.join(outDir, `resume-${format.name}-${lang}.pdf`)
  // Margins come from `@page { margin: 12mm }` in print.css — verified to
  // render as 33.75pt (12mm) offsets in the PDF content stream. Passing 0
  // here keeps the CSS rule the single source of truth (same as the browser
  // print dialog); width/height override the @page size for A4 vs Letter.
  const pdf = await page.pdf({
    path: pdfPath,
    printBackground: true,
    preferCSSPageSize: false,
    width: format.width,
    height: format.height,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
  })

  // Heuristic: PDF page count from trailer /Count or page objects.
  const text = pdf.toString('latin1')
  const countMatch = text.match(/\/Type\s*\/Pages[^>]*?\/Count\s+(\d+)/)
  const pageCount = countMatch ? Number(countMatch[1]) : null

  // Emulate print: chrome hidden, formal document visible, facts complete.
  await page.emulateMedia({ media: 'print' })
  const printChecks = await page.evaluate(() => {
    const hidden = (selector) => {
      const el = document.querySelector(selector)
      return !el || getComputedStyle(el).display === 'none'
    }
    const chromeSelectors = [
      '.topbar',
      '.sidebar',
      '.toc',
      '.search-overlay',
      '.shell',
      '.skip-link',
      '.nav-overlay',
    ]
    const engineeringApproach = document.querySelector('.engineering-approach')
    const printDocument = document.querySelector('.print-document')
    const style = printDocument ? getComputedStyle(printDocument) : null
    const rect = printDocument?.getBoundingClientRect()
    return {
      chromeHidden: chromeSelectors.every(hidden),
      chromeDetails: Object.fromEntries(
        chromeSelectors.map((s) => [s, hidden(s)]),
      ),
      engineeringApproachHidden:
        Boolean(engineeringApproach) &&
        getComputedStyle(engineeringApproach).display === 'none',
      printDocumentVisible:
        Boolean(printDocument) &&
        style.display !== 'none' &&
        style.visibility === 'visible' &&
        rect.height > 0,
      overflowX: printDocument
        ? printDocument.scrollWidth > printDocument.clientWidth + 1
        : false,
      bodyBg: getComputedStyle(document.body).backgroundColor,
      printDocumentText: printDocument?.textContent ?? '',
    }
  })

  await page.close()

  const printText = normalizeWhitespace(printChecks.printDocumentText)
  const missingStrings = expected.filter(
    (fact) => !printText.includes(normalizeWhitespace(fact)),
  )
  const approachAbsent = !printText.includes(
    normalizeWhitespace(forbiddenApproachHeading),
  )

  const okPages = isPrintPageCountAllowed(pageCount)
  const okScreen =
    screenChecks.engineeringApproachPresent &&
    screenChecks.engineeringApproachVisible &&
    screenChecks.engineeringApproachHasContent &&
    screenChecks.printDocumentHiddenOnScreen
  const okPrintChrome =
    printChecks.chromeHidden &&
    printChecks.engineeringApproachHidden &&
    printChecks.printDocumentVisible
  const okCompleteness = missingStrings.length === 0 && approachAbsent

  const printChecksReport = { ...printChecks }
  delete printChecksReport.printDocumentText
  return {
    format: format.name,
    lang,
    pdfPath,
    pageCount,
    okPages,
    okScreen,
    okPrintChrome,
    okCompleteness,
    approachAbsent,
    missingStrings,
    screenChecks,
    printChecks: printChecksReport,
    pass:
      okPages &&
      okScreen &&
      okPrintChrome &&
      okCompleteness &&
      !printChecks.overflowX,
  }
}

async function main() {
  const argv = process.argv.slice(2)
  const formats = parseFlag(argv, '--format', Object.keys(FORMATS), 'format')
  const langs = parseFlag(argv, '--lang', LANGS, 'lang')
  const baseUrl =
    process.env.PRINT_BASE_URL ?? 'http://127.0.0.1:4173/resume/'

  await mkdir(outDir, { recursive: true })

  const browser = await chromium.launch()
  const results = []

  try {
    for (const format of formats) {
      for (const lang of langs) {
        const result = await validate(browser, baseUrl, format, lang)
        results.push(result)
        const status = result.pass ? 'PASS' : 'FAIL'
        console.log(
          `[${status}] ${result.format}/${lang}: pages=${result.pageCount} screen=${result.okScreen} chromeHidden=${result.printChecks.chromeHidden} approachHidden=${result.printChecks.engineeringApproachHidden} printVisible=${result.printChecks.printDocumentVisible} complete=${result.okCompleteness} overflowX=${result.printChecks.overflowX}`,
        )
        if (result.missingStrings.length > 0) {
          console.log(`  missing: ${result.missingStrings.join(' | ')}`)
        }
        console.log(`  pdf: ${result.pdfPath}`)
      }
    }
  } finally {
    await browser.close()
  }

  await writeFile(
    path.join(outDir, 'report.json'),
    JSON.stringify(results, null, 2),
  )

  if (results.some((r) => !r.pass)) {
    process.exitCode = 1
  }
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
