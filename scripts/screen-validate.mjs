/**
 * Screen behavior validation: static metadata + language foundation.
 *
 * Usage:
 *   node scripts/screen-validate.mjs
 *
 * Expects a preview server serving the BUILT app at SCREEN_BASE_URL
 * (default http://127.0.0.1:4173/resume/).
 */

import { chromium } from 'playwright'

const APPROVED_TITLE =
  'Guilherme Ferreira — Software Engineer · Agent-Ready Systems'
const HEADLINE_EN = 'Software Engineer · Agent-Ready Systems'
const LANG_STORAGE_KEY = 'resume-lang'

const results = []

function record(name, pass, detail) {
  results.push({ name, pass, detail })
  console.log(`[${pass ? 'PASS' : 'FAIL'}] ${name}${detail ? `: ${detail}` : ''}`)
}

async function waitForLang(page, expected) {
  try {
    await page.waitForFunction(
      (lang) => document.documentElement.lang === lang,
      expected,
      { timeout: 5000 },
    )
    return true
  } catch {
    return false
  }
}

// (a) Tab title equals the approved meta title.
async function checkTitle(browser, baseUrl) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    const title = await page.title()
    record(
      'tab title matches approved meta title',
      title === APPROVED_TITLE,
      `title=${JSON.stringify(title)}`,
    )
  } finally {
    await context.close()
  }
}

// (b) ?lang=pt sets document lang to pt; headline stays EN (approved positioning).
async function checkQueryLang(browser, baseUrl) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.goto(`${baseUrl}?lang=pt`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.headline', { timeout: 10000 })
    const langOk = await waitForLang(page, 'pt')
    const headline = (await page.textContent('.headline'))?.trim() ?? ''
    record(
      '?lang=pt sets document lang, headline stays EN',
      langOk && headline === HEADLINE_EN,
      `lang=${await page.evaluate(() => document.documentElement.lang)} headline=${JSON.stringify(headline)}`,
    )
  } finally {
    await context.close()
  }
}

// (c) The set-lang control persists the choice and it survives a reload
// without the query param; the URL query is synced without a reload.
async function checkLanguageControl(browser, baseUrl) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    const control = page.locator('[data-action="set-lang"]')
    try {
      await control.waitFor({ state: 'visible', timeout: 5000 })
    } catch {
      record('set-lang control persists across reload', false, 'control missing')
      return
    }
    await control.click()
    const langOk = await waitForLang(page, 'pt')
    const stored = await page.evaluate(
      (key) => localStorage.getItem(key),
      LANG_STORAGE_KEY,
    )
    const urlSynced = new URL(page.url()).searchParams.get('lang') === 'pt'
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    const survivesReload = await waitForLang(page, 'pt')
    record(
      'set-lang control persists across reload',
      langOk && stored === 'pt' && urlSynced && survivesReload,
      `langAfterClick=${langOk} stored=${JSON.stringify(stored)} urlSynced=${urlSynced} survivesReload=${survivesReload}`,
    )
  } finally {
    await context.close()
  }
}

// (d) Invalid ?lang= falls back per resolution order (fresh storage → en).
async function checkInvalidQuery(browser, baseUrl) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.goto(`${baseUrl}?lang=xx`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.headline', { timeout: 10000 })
    const langOk = await waitForLang(page, 'en')
    record(
      'invalid ?lang= falls back to en',
      langOk,
      `lang=${await page.evaluate(() => document.documentElement.lang)}`,
    )
  } finally {
    await context.close()
  }
}

async function main() {
  const baseUrl =
    process.env.SCREEN_BASE_URL ?? 'http://127.0.0.1:4173/resume/'

  const browser = await chromium.launch()
  try {
    await checkTitle(browser, baseUrl)
    await checkQueryLang(browser, baseUrl)
    await checkLanguageControl(browser, baseUrl)
    await checkInvalidQuery(browser, baseUrl)
  } finally {
    await browser.close()
  }

  if (results.some((r) => !r.pass)) {
    process.exitCode = 1
  }
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
