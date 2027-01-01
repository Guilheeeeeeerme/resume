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
const approachPtSource = readFileSync(
  new URL('../docs/ENGINEERING_APPROACH.pt-BR.md', import.meta.url),
  'utf8',
)
const uiSource = readFileSync(
  new URL('../src/data/ui.ts', import.meta.url),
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

// Search expectations derived from the data: the project whose summary carries
// the pinned "Eval publish gate" capability, and the no-results copy per language.
const projectsRegion = region(enSource, 'projects: [', 'skills: [')
const projectIds = [...projectsRegion.matchAll(/id: '([^']+)'/g)].map((m) => m[1])
const evalGateProject = projectIds
  .map((id) => ({ id, entry: region(projectsRegion, `id: '${id}'`, '\n    {') }))
  .find(({ entry }) => entry.includes('Eval publish gate'))
const evalGateName = evalGateProject
  ? (/name: '([^']+)'/.exec(evalGateProject.entry)?.[1] ?? '')
  : ''

const NO_RESULTS_EN =
  /searchNoResults: '([^']+)'/.exec(region(uiSource, 'en: {', 'pt: {'))?.[1] ?? ''
const NO_RESULTS_PT =
  /searchNoResults: '([^']+)'/.exec(region(uiSource, 'pt: {', null))?.[1] ?? ''

// First PT pillar heading and its first word as a PT search term.
const ptFirstPillar =
  [...approachPtSource.matchAll(/^## (.+)$/gm)][0]?.[1].trim() ?? ''
const ptSearchTerm = ptFirstPillar.split(' ')[0].toLowerCase()

// Guard against vacuous assertions: an empty expectation (e.g. a broken
// regex) would match any textContent, so fail loudly before any check runs.
for (const [label, value] of [
  ['NO_RESULTS_EN', NO_RESULTS_EN],
  ['NO_RESULTS_PT', NO_RESULTS_PT],
  ['evalGateProject.id', evalGateProject?.id],
  ['evalGateName', evalGateName],
  ['ptFirstPillar', ptFirstPillar],
  ['ptSearchTerm', ptSearchTerm],
]) {
  if (!value) {
    console.error(`[FAIL] search expectation extraction broke: ${label} is empty`)
    process.exit(1)
  }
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

    // Search modal at 375px: opens, no horizontal overflow, Esc closes.
    await page.keyboard.press('Control+k')
    const searchOpenOk = await dialogVisible(page)
    const overflowSearch = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    )
    await page.keyboard.press('Escape')
    const searchClosedOk = await dialogGone(page)

    record(
      'mobile 375×812: no overflow, drawer opens/closes',
      !overflowClosed &&
        toggleVisible &&
        openOk &&
        !overflowOpen &&
        closedOk &&
        searchOpenOk &&
        !overflowSearch &&
        searchClosedOk,
      `overflowClosed=${overflowClosed} toggleVisible=${toggleVisible} open=${openOk} overflowOpen=${overflowOpen} closed=${closedOk} search=${searchOpenOk}/overflow=${overflowSearch}/closed=${searchClosedOk}`,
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

// Shared helpers for the search checks.
async function dialogVisible(page) {
  return page
    .waitForSelector('[role="dialog"]', { state: 'visible', timeout: 3000 })
    .then(() => true)
    .catch(() => false)
}

async function dialogGone(page) {
  return page
    .waitForSelector('[role="dialog"]', { state: 'hidden', timeout: 3000 })
    .then(() => true)
    .catch(() => false)
}

async function scrolledTo(page, anchor) {
  return page
    .waitForFunction(
      (id) => {
        const el = document.getElementById(id)
        if (!el) return false
        const top = el.getBoundingClientRect().top
        return top >= 0 && top <= 160
      },
      anchor,
      { timeout: 5000 },
    )
    .then(() => true)
    .catch(() => false)
}

// The jump sets the hash one tick after closing (body scroll unlock first).
async function hashBecomes(page, expected) {
  return page
    .waitForFunction((h) => window.location.hash === h, expected, {
      timeout: 3000,
    })
    .then(() => true)
    .catch(() => false)
}

// (l) ⌘K search: Ctrl+K opens, Toptal ranks first, Enter/click jump and close,
// Eval publish gate finds Concurseria, no-match copy, Esc closes + focus restore.
async function checkSearch(browser, baseUrl) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  })
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.waitForSelector('.job', { timeout: 10000 })

    await page.keyboard.press('Control+k')
    const openOk = await dialogVisible(page)
    if (!openOk) {
      record('search: Ctrl+K opens dialog', false, 'dialog never appeared')
      return
    }
    const inputFocused = await page.evaluate(
      () =>
        document.activeElement?.getAttribute('data-action') === 'search-input',
    )
    const emptyResults = await page
      .locator('[data-action="search-result"]')
      .count()

    // Toptal: title match must rank first and carry the #toptal anchor.
    await page.locator('[data-action="search-input"]').fill('Toptal')
    const toptalResult = page.locator(
      '[data-action="search-result"][data-anchor="toptal"]',
    )
    const toptalListed = await toptalResult
      .waitFor({ state: 'visible', timeout: 3000 })
      .then(() => true)
      .catch(() => false)
    const firstAnchor = toptalListed
      ? await page
          .locator('[data-action="search-result"]')
          .first()
          .getAttribute('data-anchor')
      : null
    // ↑/↓ move the active option (aria-activedescendant on the combobox).
    const input = page.locator('[data-action="search-input"]')
    await page.keyboard.press('ArrowDown')
    const downActive = await input.getAttribute('aria-activedescendant')
    await page.keyboard.press('ArrowUp')
    const upActive = await input.getAttribute('aria-activedescendant')
    await page.keyboard.press('Enter')
    const enterClosed = await dialogGone(page)
    const enterHashOk = await hashBecomes(page, '#toptal')
    const enterHash = new URL(page.url()).hash
    const enterScrolled = await scrolledTo(page, 'toptal')

    // Eval publish gate → Concurseria project, jumped by click.
    await page.click('[data-action="open-search"]')
    const reopened = await dialogVisible(page)
    await page
      .locator('[data-action="search-input"]')
      .fill('Eval publish gate')
    const gateResult = page.locator(
      `[data-action="search-result"][data-anchor="${evalGateProject?.id}"]`,
    )
    const gateListed = await gateResult
      .waitFor({ state: 'visible', timeout: 3000 })
      .then(() => true)
      .catch(() => false)
    const gateTitle = gateListed
      ? ((await gateResult.textContent()) ?? '')
      : ''
    if (gateListed) await gateResult.click()
    const clickClosed = await dialogGone(page)
    const clickHashOk = await hashBecomes(
      page,
      `#${evalGateProject?.id ?? ''}`,
    )
    const clickHash = new URL(page.url()).hash
    const clickScrolled = await scrolledTo(page, evalGateProject?.id ?? '')

    // Long result list: ↑/↓ keeps the active option scrolled into view.
    await page.click('[data-action="open-search"]')
    await dialogVisible(page)
    await page.locator('[data-action="search-input"]').fill('e')
    for (let i = 0; i < 15; i++) await page.keyboard.press('ArrowDown')
    const activeVisible = await page.evaluate(() => {
      const list = document.getElementById('search-results-list')
      const id = document
        .querySelector('[data-action="search-input"]')
        ?.getAttribute('aria-activedescendant')
      const opt = id ? document.getElementById(id) : null
      if (!list || !opt) return false
      const l = list.getBoundingClientRect()
      const o = opt.getBoundingClientRect()
      return o.top >= l.top - 1 && o.bottom <= l.bottom + 1
    })
    await page.keyboard.press('Escape')
    await dialogGone(page)

    // No-match copy, then Esc closes and focus returns to the trigger button.
    await page.click('[data-action="open-search"]')
    await dialogVisible(page)
    await page
      .locator('[data-action="search-input"]')
      .fill('zzz-no-match-999')
    const emptyText = await page
      .waitForFunction(
        (copy) =>
          [...document.querySelectorAll('[role="dialog"] *')].some(
            (el) => el.children.length === 0 && el.textContent.trim() === copy,
          ),
        NO_RESULTS_EN,
        { timeout: 3000 },
      )
      .then(() => true)
      .catch(() => false)
    await page.keyboard.press('Escape')
    const escClosed = await dialogGone(page)
    const focusRestored = await page.evaluate(
      () =>
        document.activeElement?.getAttribute('data-action') === 'open-search',
    )

    // Dark theme: the modal follows the Notion-dark tokens.
    await page.click('[data-action="cycle-theme"]')
    await page.click('[data-action="cycle-theme"]')
    await page.click('[data-action="open-search"]')
    await dialogVisible(page)
    const darkBg = await page.evaluate(() => {
      const modal = document.querySelector('.search-modal')
      return modal ? getComputedStyle(modal).backgroundColor : ''
    })
    await page.keyboard.press('Escape')
    await dialogGone(page)

    const pass =
      inputFocused &&
      emptyResults === 0 &&
      toptalListed &&
      firstAnchor === 'toptal' &&
      downActive === 'search-option-1' &&
      upActive === 'search-option-0' &&
      enterClosed &&
      enterHashOk &&
      enterScrolled &&
      reopened &&
      gateListed &&
      gateTitle.includes(evalGateName) &&
      clickClosed &&
      clickHashOk &&
      clickScrolled &&
      activeVisible &&
      emptyText &&
      escClosed &&
      focusRestored &&
      darkBg === 'rgb(25, 25, 25)'
    record(
      'search: Ctrl+K, Toptal rank/jump, Eval publish gate → Concurseria, no-match, Esc',
      pass,
      `inputFocused=${inputFocused} emptyResults=${emptyResults} toptal=${toptalListed} first=${firstAnchor} arrows=${downActive}/${upActive} enter=${enterClosed}/${enterHash}/${enterScrolled} gate=${gateListed} gateTitle=${gateTitle.includes(evalGateName)} click=${clickClosed}/${clickHash}/${clickScrolled} activeVisible=${activeVisible} noMatch=${emptyText} esc=${escClosed} focusRestored=${focusRestored} darkBg=${darkBg}`,
    )
  } finally {
    await context.close()
  }
}

// (m) PT search: Meta+K opens, PT pillar term finds the pillar anchor, PT copy.
async function checkSearchPt(browser, baseUrl) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  })
  try {
    const page = await context.newPage()
    await page.goto(`${baseUrl}?lang=pt`, { waitUntil: 'networkidle' })
    await page.waitForSelector('.job', { timeout: 10000 })

    // Expected anchor = the rendered id of the h3 carrying the first PT pillar.
    const pillarAnchor = await page.evaluate((heading) => {
      const h3 = [...document.querySelectorAll('.engineering-approach h3')].find(
        (h) => h.textContent.trim() === heading,
      )
      return h3?.id ?? ''
    }, ptFirstPillar)

    await page.keyboard.press('Meta+k')
    const openOk = await dialogVisible(page)
    if (!openOk || !pillarAnchor || !ptSearchTerm) {
      record(
        'search PT: Meta+K opens, pillar term finds pillar, PT no-match copy',
        false,
        `open=${openOk} pillarAnchor=${JSON.stringify(pillarAnchor)} term=${JSON.stringify(ptSearchTerm)}`,
      )
      return
    }
    await page
      .locator('[data-action="search-input"]')
      .fill(ptSearchTerm)
    const pillarResult = page.locator(
      `[data-action="search-result"][data-anchor="${pillarAnchor}"]`,
    )
    const listed = await pillarResult
      .waitFor({ state: 'visible', timeout: 3000 })
      .then(() => true)
      .catch(() => false)
    const firstAnchor = listed
      ? await page
          .locator('[data-action="search-result"]')
          .first()
          .getAttribute('data-anchor')
      : null
    await page.keyboard.press('Enter')
    const closed = await dialogGone(page)
    const hashOk = await hashBecomes(page, `#${pillarAnchor}`)
    const hash = new URL(page.url()).hash
    const scrolled = await scrolledTo(page, pillarAnchor)

    await page.click('[data-action="open-search"]')
    await dialogVisible(page)
    await page
      .locator('[data-action="search-input"]')
      .fill('zzz-no-match-999')
    const emptyText = await page
      .waitForFunction(
        (copy) =>
          [...document.querySelectorAll('[role="dialog"] *')].some(
            (el) => el.children.length === 0 && el.textContent.trim() === copy,
          ),
        NO_RESULTS_PT,
        { timeout: 3000 },
      )
      .then(() => true)
      .catch(() => false)
    await page.keyboard.press('Escape')

    const pass =
      listed &&
      firstAnchor === pillarAnchor &&
      closed &&
      hashOk &&
      scrolled &&
      emptyText
    record(
      'search PT: Meta+K opens, pillar term finds pillar, PT no-match copy',
      pass,
      `term=${JSON.stringify(ptSearchTerm)} listed=${listed} first=${firstAnchor} anchor=${pillarAnchor} jump=${closed}/${hash}/${scrolled} noMatch=${emptyText}`,
    )
  } finally {
    await context.close()
  }
}

// (n) Repeat search jump: jumping to the anchor the URL already points at
// must still scroll (hash assignment alone is a no-op when it matches).
async function checkRepeatJump(browser, baseUrl) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  })
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.waitForSelector('.job', { timeout: 10000 })

    const jumpToToptal = async () => {
      await page.click('[data-action="open-search"]')
      await dialogVisible(page)
      await page.locator('[data-action="search-input"]').fill('Toptal')
      await page
        .locator('[data-action="search-result"][data-anchor="toptal"]')
        .waitFor({ state: 'visible', timeout: 3000 })
      await page.keyboard.press('Enter')
      await dialogGone(page)
    }

    await jumpToToptal()
    const firstScrolled = await scrolledTo(page, 'toptal')
    // Scroll far away from the target, then jump to the same anchor again.
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight),
    )
    const awayOk = await page
      .waitForFunction(
        () => {
          const el = document.getElementById('toptal')
          return !!el && el.getBoundingClientRect().top < -200
        },
        { timeout: 5000 },
      )
      .then(() => true)
      .catch(() => false)
    await jumpToToptal()
    const repeatScrolled = await scrolledTo(page, 'toptal')
    const hashOk = await hashBecomes(page, '#toptal')
    record(
      'repeat search jump to current anchor scrolls back',
      firstScrolled && awayOk && repeatScrolled && hashOk,
      `first=${firstScrolled} away=${awayOk} repeat=${repeatScrolled} hash=${hashOk}`,
    )
  } finally {
    await context.close()
  }
}

// (o) Deep links land on their anchor after React mounts (native fragment
// scroll runs before the anchors exist): ?lang=pt#anchor and plain #anchor.
async function checkDeepLinks(browser, baseUrl) {
  const cases = [
    [
      'deep link ?lang=pt#concurseria lands on anchor',
      `${baseUrl}?lang=pt#concurseria`,
      'concurseria',
      'pt',
    ],
    ['deep link #toptal lands on anchor', `${baseUrl}#toptal`, 'toptal', 'en'],
  ]
  for (const [label, url, anchor, lang] of cases) {
    const context = await browser.newContext()
    try {
      const page = await context.newPage()
      await page.goto(url, { waitUntil: 'networkidle' })
      await page.waitForSelector('.job', { timeout: 10000 })
      const langOk = await waitForLang(page, lang)
      const landed = await scrolledTo(page, anchor)
      record(label, langOk && landed, `lang=${langOk} landed=${landed}`)
    } finally {
      await context.close()
    }
  }
}

// (p) Language switch: an EN pillar hash with no PT counterpart is cleared
// (?lang kept); a language-neutral anchor survives and stays landed.
async function checkLangSwitchHash(browser, baseUrl) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  })
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.waitForSelector('.job', { timeout: 10000 })
    const pillarAnchor = await page.evaluate((heading) => {
      const h3 = [...document.querySelectorAll('.engineering-approach h3')].find(
        (h) => h.textContent.trim() === heading,
      )
      return h3?.id ?? ''
    }, expected.pillars[0])
    if (!pillarAnchor) {
      record(
        'language switch clears stale pillar hash, keeps neutral anchor',
        false,
        'EN pillar anchor not found',
      )
      return
    }
    await page.click(`.sidebar a[href="#${pillarAnchor}"]`)
    await scrolledTo(page, pillarAnchor)
    await page.click('[data-action="set-lang"]')
    const ptOk = await waitForLang(page, 'pt')
    const cleared = await page
      .waitForFunction(() => window.location.hash === '', { timeout: 5000 })
      .then(() => true)
      .catch(() => false)
    const queryKept = new URL(page.url()).searchParams.get('lang') === 'pt'

    // A language-neutral anchor survives the switch and re-lands.
    await page.click('.sidebar a[href="#toptal"]')
    await scrolledTo(page, 'toptal')
    await page.click('[data-action="set-lang"]')
    const enOk = await waitForLang(page, 'en')
    const kept = await hashBecomes(page, '#toptal')
    const relanded = await scrolledTo(page, 'toptal')
    record(
      'language switch clears stale pillar hash, keeps neutral anchor',
      ptOk && cleared && queryKept && enOk && kept && relanded,
      `pillar=${pillarAnchor} pt=${ptOk} cleared=${cleared} queryKept=${queryKept} en=${enOk} kept=${kept} relanded=${relanded}`,
    )
  } finally {
    await context.close()
  }
}

// (q) Mobile → desktop resize closes the drawer and removes the dim overlay;
// Escape still closes the drawer on mobile; desktop stays clickable.
async function checkDrawerBreakpoint(browser, baseUrl) {
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 },
  })
  try {
    const page = await context.newPage()
    await page.goto(baseUrl, { waitUntil: 'networkidle' })
    await page.waitForSelector('.job', { timeout: 10000 })
    const toggle = page.locator('[data-action="toggle-nav"]')
    const drawerOpen = () =>
      page
        .waitForFunction(
          () => document.querySelector('.sidebar')?.classList.contains('is-open'),
          { timeout: 5000 },
        )
        .then(() => true)
        .catch(() => false)
    const drawerClosed = () =>
      page
        .waitForFunction(
          () =>
            !document.querySelector('.sidebar')?.classList.contains('is-open'),
          { timeout: 5000 },
        )
        .then(() => true)
        .catch(() => false)

    await toggle.click()
    const opened = await drawerOpen()
    await page.keyboard.press('Escape')
    const escClosed = await drawerClosed()
    await toggle.click()
    const reopened = await drawerOpen()
    await page.setViewportSize({ width: 1280, height: 900 })
    const closedOnDesktop = await drawerClosed()
    const overlayGone = await page.evaluate(() => {
      const overlay = document.querySelector('.nav-overlay')
      return !overlay || getComputedStyle(overlay).display === 'none'
    })
    // If a stale overlay intercepted clicks, this actionability check fails.
    const clickOk = await page
      .locator('[data-action="open-search"]')
      .click({ timeout: 5000 })
      .then(() => true)
      .catch(() => false)
    const searchOpened = clickOk && (await dialogVisible(page))
    await page.keyboard.press('Escape')
    record(
      'drawer closes on mobile→desktop resize, overlay gone, Escape intact',
      opened && escClosed && reopened && closedOnDesktop && overlayGone && searchOpened,
      `opened=${opened} esc=${escClosed} reopened=${reopened} closedOnDesktop=${closedOnDesktop} overlayGone=${overlayGone} clickOk=${clickOk}`,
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
    await checkSearch(browser, baseUrl)
    await checkSearchPt(browser, baseUrl)
    await checkRepeatJump(browser, baseUrl)
    await checkDeepLinks(browser, baseUrl)
    await checkLangSwitchHash(browser, baseUrl)
    await checkDrawerBreakpoint(browser, baseUrl)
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
