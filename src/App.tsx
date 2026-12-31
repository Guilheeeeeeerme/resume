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

function App() {
  // Exactly one instance of each stateful hook; passed down via props.
  const { mode, cycleMode } = useTheme()
  const { lang, setLang } = useLang()
  const resume = resumes[lang]
  const t = ui[lang]

  const [navOpen, setNavOpen] = useState(false)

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
      document
        .querySelector<HTMLElement>('[data-action="toggle-nav"]')
        ?.focus()
    }
    prevNavOpen.current = navOpen
  }, [navOpen])

  // Search modal arrives in Task 4; the control is present and wired.
  const openSearch = () => {
    /* placeholder — Task 4 builds the ⌘K modal */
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
        onSearchOpen={openSearch}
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

      {navOpen && (
        <div
          className="nav-overlay screen-only"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}

export default App
