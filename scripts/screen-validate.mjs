/**
 * Screen behavior validation: static metadata + language foundation.
 *
 * Usage:
 *   node scripts/screen-validate.mjs
 *
 * Expects a preview server serving the BUILT app at SCREEN_BASE_URL
 * (default http://127.0.0.1:4173/resume/).
 */

import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'

const APPROVED_TITLE =
  'Guilherme Ferreira — Software Engineer · Agent-Ready Systems'
const HEADLINE_EN = 'Software Engineer · Agent-Ready Systems'
const LANG_STORAGE_KEY = 'resume-lang'
const THEME_STORAGE_KEY = 'resume-theme'

// Expected counts are derived from the factual data files, not magic numbers.
const enSource = readFileSync(
  new URL('../src/data/resume.en.ts', import.meta.url),
  'utf8',
)
const approachEnSource = readFileSync(
  new URL('../docs/ENGINEERING_APPROACH.md', import.meta.url),
  'utf8',
)

function region(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker)
  if (start === -1) return ''
  const from = start + startMarker.length
  const end = endMarker ? source.indexOf(endMarker, from) : -1
  return source.slice(from, end === -1 ? undefined : end)
}

function countMatches(text, pattern) {
  return (text.match(pattern) ?? []).length
}

const experienceRegion = region(enSource, 'experience: [', 'education: [')
const experienceIds = [...experienceRegion.matchAll(/id: '([^']+)'/g)].map(
  (m) => m[1],
)

// Per-job bullet total = printHighlights + extendedHighlights (all inline).
// NOTE: the end marker '\n    {' relies on experience entries being indented
// four spaces in resume.en.ts (the next sibling object). The last entry has no
// following sibling, so region() falls back to the end of experienceRegion.
const expectedJobBullets = experienceIds.map((id) => {
  const entry = region(experienceRegion, `id: '${id}'`, '\n    {')
  const printBlock = region(entry, 'printHighlights: [', 'extendedHighlights: [')
  const extendedBlock = region(entry, 'extendedHighlights: [', 'technologies: [')
  return (
    countMatches(printBlock, /^\s*["']/gm) +
    countMatches(extendedBlock, /^\s*["']/gm)
  )
})

const expected = {
  jobs: experienceIds.length,
  skillGroups: countMatches(
    region(enSource, 'skills: [', 'skillsKeywords:'),
    /label: ["']/g,
  ),
  projects: countMatches(
    region(enSource, 'projects: [', 'skills: ['),
    /id: ["']/g,
  ),
  education: countMatches(
    region(enSource, 'education: [', 'languages: ['),
    /degree: ["']/g,
  ),
  achievements: countMatches(
    region(enSource, 'keyAchievements: [', 'projects: ['),
    /title: ["']/g,
  ),
  // First five `## ` headings are the pillars (the sixth is Workflow references).
  pillars: [...approachEnSource.matchAll(/^## (.+)$/gm)]
    .slice(0, 5)
    .map((m) => m[1].trim()),
}

const PT_SECTIONS = {
  experience: 'Experiência',
  approach: 'Abordagem de Engenharia',
  projects: 'Projetos',
  skills: 'Habilidades',
  education: 'Formação e Idiomas',
}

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

// (e) Direct reading: everything expanded with no clicks; no <details>.
async function checkDirectRead(browser, baseUrl) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.waitForSelector('.job', { timeout: 10000 })
    const dom = await page.evaluate(() => {
      const visible = (el) => !!el && el.offsetParent !== null
      return {
        jobs: [...document.querySelectorAll('.job')].map((j) => ({
          id: j.id,
          bullets: j.querySelectorAll('li').length,
          extendedVisible: visible(j.querySelector('.job-extended')),
        })),
        details: document.querySelectorAll('details').length,
        pillars: [...document.querySelectorAll('.engineering-approach h3')]
          .filter(visible)
          .map((h) => h.textContent.trim()),
        skillGroups: document.querySelectorAll('.skill-group').length,
        projects: document.querySelectorAll('.project-card').length,
        education: document.querySelectorAll('.edu').length,
        educationText: document.querySelector('#education')?.textContent ?? '',
        achievements: document.querySelectorAll('.achievement').length,
        calloutVisible: visible(document.querySelector('.most-amazing')),
      }
    })

    const jobsOk =
      dom.jobs.length === expected.jobs &&
      dom.jobs.every(
        (j, i) =>
          j.id === experienceIds[i] &&
          j.bullets === expectedJobBullets[i] &&
          j.extendedVisible,
      )
    const pillarsOk =
      expected.pillars.length === 5 &&
      expected.pillars.every((p) => dom.pillars.includes(p))
    const pass =
      jobsOk &&
      dom.details === 0 &&
      pillarsOk &&
      dom.skillGroups === expected.skillGroups &&
      dom.projects === expected.projects &&
      dom.education === expected.education &&
      dom.educationText.includes('University of Regina') &&
      dom.achievements === expected.achievements &&
      dom.calloutVisible

    record(
      'direct reading: all content expanded, no clicks, no <details>',
      pass,
      `jobs=${dom.jobs.length}/${expected.jobs} bulletsOk=${jobsOk} details=${dom.details} pillars=${pillarsOk} skills=${dom.skillGroups}/${expected.skillGroups} projects=${dom.projects}/${expected.projects} edu=${dom.education}/${expected.education} achievements=${dom.achievements}/${expected.achievements} callout=${dom.calloutVisible}`,
    )
  } finally {
    await context.close()
  }
}

// (f) Scroll-spy marks the active section in sidebar AND TOC.
async function checkScrollSpy(browser, baseUrl) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.waitForSelector('#projects', { timeout: 10000 })
    await page.evaluate(() =>
      document.querySelector('#projects').scrollIntoView(),
    )
    const marked = await page
      .waitForFunction(
        () => {
          const side = document.querySelector(
            '.sidebar a[href="#projects"]',
          )
          const toc = document.querySelector('.toc a[href="#projects"]')
          return (
            side?.getAttribute('aria-current') === 'true' &&
            toc?.getAttribute('aria-current') === 'true'
          )
        },
        { timeout: 5000 },
      )
      .then(() => true)
      .catch(() => false)
    record('scroll-spy marks #projects in sidebar and TOC', marked)
  } finally {
    await context.close()
  }
}

// (g) Clicking a sidebar item scrolls to its anchor.
async function checkSidebarClick(browser, baseUrl) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.waitForSelector('.sidebar a[href="#projects"]', {
      timeout: 10000,
    })
    await page.click('.sidebar a[href="#projects"]')
    const scrolled = await page
      .waitForFunction(
        () => {
          const el = document.querySelector('#projects')
          if (!el) return false
          const top = el.getBoundingClientRect().top
          return top >= 0 && top <= 160
        },
        { timeout: 5000 },
      )
      .then(() => true)
      .catch(() => false)
    record('sidebar click scrolls to anchor', scrolled)
  } finally {
    await context.close()
  }
}

// (h) Mobile 375×812: no horizontal overflow; drawer opens/closes.
async function checkMobile(browser, baseUrl) {
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 },
  })
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.waitForSelector('.job', { timeout: 10000 })
    const overflowClosed = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    )
    const toggle = page.locator('[data-action="toggle-nav"]')
    const toggleVisible = await toggle.isVisible().catch(() => false)
    await toggle.click()
    const openOk = await page
      .waitForFunction(
        () => document.querySelector('.sidebar')?.classList.contains('is-open'),
        { timeout: 5000 },
      )
      .then(() => true)
      .catch(() => false)
    const overflowOpen = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    )
    await toggle.click()
    const closedOk = await page
      .waitForFunction(
        () =>
          !document.querySelector('.sidebar')?.classList.contains('is-open'),
        { timeout: 5000 },
      )
      .then(() => true)
      .catch(() => false)
    record(
      'mobile 375×812: no overflow, drawer opens/closes',
      !overflowClosed && toggleVisible && openOk && !overflowOpen && closedOk,
      `overflowClosed=${overflowClosed} toggleVisible=${toggleVisible} open=${openOk} overflowOpen=${overflowOpen} closed=${closedOk}`,
    )
  } finally {
    await context.close()
  }
}

// (i) Desktop 1280: sidebar and TOC visible.
async function checkDesktop(browser, baseUrl) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  })
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.waitForSelector('.job', { timeout: 10000 })
    const sideVisible = await page.locator('.sidebar').isVisible()
    const tocVisible = await page.locator('.toc').isVisible()
    record(
      'desktop 1280: sidebar and TOC visible',
      sideVisible && tocVisible,
      `sidebar=${sideVisible} toc=${tocVisible}`,
    )
  } finally {
    await context.close()
  }
}

// (j) Theme cycle changes data-theme and persists across reload.
async function checkTheme(browser, baseUrl) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    const cycle = page.locator('[data-action="cycle-theme"]')
    await cycle.waitFor({ state: 'visible', timeout: 5000 })
    // Fresh context starts in system (resolved light); two cycles → dark.
    await cycle.click()
    await cycle.click()
    const darkOk = await page
      .waitForFunction(
        () => document.documentElement.dataset.theme === 'dark',
        { timeout: 5000 },
      )
      .then(() => true)
      .catch(() => false)
    const stored = await page.evaluate(
      (key) => localStorage.getItem(key),
      THEME_STORAGE_KEY,
    )
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    const persists = await page
      .waitForFunction(
        () => document.documentElement.dataset.theme === 'dark',
        { timeout: 5000 },
      )
      .then(() => true)
      .catch(() => false)
    record(
      'cycle-theme switches to dark and persists',
      darkOk && stored === 'dark' && persists,
      `dark=${darkOk} stored=${JSON.stringify(stored)} persists=${persists}`,
    )
  } finally {
    await context.close()
  }
}

// (k) PT: section titles translated, PT dates, EN headline.
async function checkPt(browser, baseUrl) {
  const context = await browser.newContext()
  try {
    const page = await context.newPage()
    await page.goto(`${baseUrl}?lang=pt`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.job', { timeout: 10000 })
    const dom = await page.evaluate(() => ({
      titles: [...document.querySelectorAll('.section-title')].map((h) =>
        h.textContent.trim(),
      ),
      dates: [...document.querySelectorAll('.job-date')].map((d) =>
        d.textContent.trim(),
      ),
      headline: document.querySelector('.headline')?.textContent.trim() ?? '',
      body: document.body.textContent,
    }))
    const titlesOk = Object.values(PT_SECTIONS).every((t) =>
      dom.titles.includes(t),
    )
    const datesOk =
      dom.dates.includes('Set 2026 – Atual') &&
      dom.dates.includes('Abr 2024 – Ago 2026')
    const pass =
      titlesOk &&
      datesOk &&
      dom.headline === HEADLINE_EN &&
      dom.body.includes('Brasil')
    record(
      'PT: translated section titles, PT dates, EN headline',
      pass,
      `titles=${titlesOk} dates=${datesOk} headline=${dom.headline === HEADLINE_EN} brasil=${dom.body.includes('Brasil')}`,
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
    await checkDirectRead(browser, baseUrl)
    await checkScrollSpy(browser, baseUrl)
    await checkSidebarClick(browser, baseUrl)
    await checkMobile(browser, baseUrl)
    await checkDesktop(browser, baseUrl)
    await checkTheme(browser, baseUrl)
    await checkPt(browser, baseUrl)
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
