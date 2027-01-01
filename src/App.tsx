import { useEffect, useMemo, useRef, useState } from 'react'
import { resumes } from './data/resume'
import { ui } from './data/ui'
import { useLang } from './hooks/useLang'
import { useTheme } from './hooks/useTheme'
import { useScrollSpy } from './hooks/useScrollSpy'
import { SECTION_IDS, approachPillars } from './lib/outline'
import { JsonLd } from './components/JsonLd'
import { TopBar } from './components/TopBar'
import { Sidebar } from './components/Sidebar'
import { Toc } from './components/Toc'
import { Overview } from './components/Overview'
import { ExperienceSection } from './components/ExperienceSection'
import { ApproachSection } from './components/ApproachSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { EducationSection } from './components/EducationSection'
import { SearchModal } from './components/SearchModal'
import { PrintDocument } from './components/PrintDocument'

function App() {
  // Exactly one instance of each stateful hook; passed down via props.
  const { mode, cycleMode } = useTheme()
  const { lang, setLang } = useLang()
  const resume = resumes[lang]
  const t = ui[lang]

  const [navOpen, setNavOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const pillars = useMemo(() => approachPillars(lang), [lang])
  const jobIds = useMemo(() => resume.experience.map((j) => j.id), [resume])
  const outlineIds = useMemo(
    () => [
      'overview',
      'experience',
      ...jobIds,
      'approach',
      ...pillars.map((p) => p.id),
      'projects',
      'skills',
      'education',
    ],
    [jobIds, pillars],
  )
  const activeId = useScrollSpy(outlineIds)

  // Map a sub-item (job / pillar) to its top-level section for the TOC.
  const activeSection = useMemo(() => {
    if (pillars.some((p) => p.id === activeId)) return 'approach'
    if (jobIds.includes(activeId)) return 'experience'
    return (SECTION_IDS as readonly string[]).includes(activeId)
      ? activeId
      : 'overview'
  }, [activeId, pillars, jobIds])

  useEffect(() => {
    if (!navOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navOpen])

  // Drawer focus: move into the outline on open, back to the toggle on close.
  const prevNavOpen = useRef(false)
  useEffect(() => {
    if (navOpen) {
      document
        .querySelector<HTMLElement>('#sidebar .outline-item')
        ?.focus()
    } else if (prevNavOpen.current) {
      const toggle = document.querySelector<HTMLElement>(
        '[data-action="toggle-nav"]',
      )
      // The toggle is display:none at desktop widths; focusing a hidden
      // element is a no-op, so leave focus where it is in that case.
      if (toggle && toggle.offsetParent !== null) toggle.focus()
    }
    prevNavOpen.current = navOpen
  }, [navOpen])

  // The drawer is mobile-only: crossing to the desktop breakpoint closes it
  // so the dim overlay never persists over the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setNavOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Deep links (spec §7.2): native fragment scroll runs before React mounts
  // the anchors, so land on location.hash after mount — and again after a
  // language switch, where pillar slugs are language-specific. An anchor
  // that does not exist in the active language is cleared (?lang= is kept).
  useEffect(() => {
    const raw = window.location.hash.slice(1)
    if (!raw) return
    let anchor = raw
    try {
      anchor = decodeURIComponent(raw)
    } catch {
      /* keep the raw fragment */
    }
    const target = document.getElementById(anchor)
    if (!target) {
      const url = new URL(window.location.href)
      url.hash = ''
      window.history.replaceState(null, '', url.toString())
      return
    }
    // Instant landing: a deep link should open at its section, not animate
    // from the page top. (In-page navigation stays CSS-smooth.)
    target.scrollIntoView({ behavior: 'instant' })
  }, [lang])

  // ⌘K / Ctrl+K opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Search jump: close the modal, then navigate to the anchor exactly like
  // a sidebar link (native hash scroll: smooth, auto under reduced motion).
  // Deferred one tick so the modal unmounts and unlocks body scroll first.
  const jumpTo = (anchor: string) => {
    setSearchOpen(false)
    setNavOpen(false)
    window.setTimeout(() => {
      // Assigning a hash that already equals the target is a browser no-op
      // (no scroll), so a repeat jump to the current anchor scrolls explicitly.
      const repeated = window.location.hash === `#${anchor}`
      window.location.hash = anchor
      if (repeated) document.getElementById(anchor)?.scrollIntoView()
    }, 0)
  }

  const printedOn = new Date().toLocaleDateString(
    lang === 'pt' ? 'pt-BR' : 'en-US',
    { month: 'short', day: 'numeric', year: 'numeric' },
  )

  return (
    <>
      <JsonLd resume={resume} />
      <a className="skip-link screen-only" href="#resume-content">
        {t.skipLink}
      </a>

      <TopBar
        lang={lang}
        setLang={setLang}
        mode={mode}
        cycleMode={cycleMode}
        onSearchOpen={() => setSearchOpen(true)}
        onToggleNav={() => setNavOpen((open) => !open)}
        navOpen={navOpen}
      />

      <div className="shell">
        <Sidebar
          lang={lang}
          activeId={activeId}
          open={navOpen}
          onClose={() => setNavOpen(false)}
        />

        <main id="resume-content" className="resume reading-column" tabIndex={-1}>
          <Overview resume={resume} lang={lang} />
          <ExperienceSection resume={resume} lang={lang} />
          <ApproachSection lang={lang} />
          <ProjectsSection resume={resume} lang={lang} />
          <SkillsSection resume={resume} lang={lang} />
          <EducationSection resume={resume} lang={lang} />

          <footer className="resume-footer screen-only">
            {t.footerPrintedOn} {printedOn} · {t.footerLatest}{' '}
            <a
              href="https://guilheeeeeeerme.github.io/resume/"
              target="_blank"
              rel="noopener noreferrer"
            >
              guilheeeeeeerme.github.io/resume
            </a>{' '}
            — {t.footerNote}
          </footer>
        </main>

        <Toc lang={lang} activeId={activeSection} />
      </div>

      {/* Formal independent print document (spec §8) — hidden on screen,
          exported in the active UI language via window.print(). */}
      <PrintDocument resume={resumes[lang]} lang={lang} />

      {navOpen && (
        <div
          className="nav-overlay screen-only"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <SearchModal
        lang={lang}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJump={jumpTo}
      />
    </>
  )
}

export default App
