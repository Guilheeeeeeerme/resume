import type { Lang } from '../types/resume'
import type { ThemeMode } from '../hooks/useTheme'
import { resumes } from '../data/resume'
import { ui } from '../data/ui'

type Props = {
  lang: Lang
  setLang: (next: Lang) => void
  mode: ThemeMode
  cycleMode: () => void
  onSearchOpen: () => void
  onToggleNav: () => void
  navOpen: boolean
}

/** Fixed top bar: breadcrumb + search / language / theme / export controls. */
export function TopBar({
  lang,
  setLang,
  mode,
  cycleMode,
  onSearchOpen,
  onToggleNav,
  navOpen,
}: Props) {
  const t = ui[lang]
  const name = resumes[lang].name

  return (
    <header className="topbar screen-only">
      <button
        type="button"
        className="topbar-btn nav-toggle"
        data-action="toggle-nav"
        onClick={onToggleNav}
        aria-label={t.navToggleLabel}
        aria-expanded={navOpen}
        aria-controls="sidebar"
      >
        ☰
      </button>

      <span className="crumb">
        <span className="crumb-name">{name}</span>
        <span className="crumb-sep">/</span>
        <span>{t.docTitle}</span>
      </span>

      <span className="topbar-spacer" />

      <button
        type="button"
        className="topbar-btn"
        data-action="open-search"
        onClick={onSearchOpen}
        aria-label={t.searchOpen}
        aria-haspopup="dialog"
      >
        <span className="btn-icon" aria-hidden="true">
          🔍
        </span>
        <span className="btn-label">{t.searchOpen}</span>
        <kbd>⌘K</kbd>
      </button>

      <button
        type="button"
        className="topbar-btn"
        data-action="set-lang"
        onClick={() => setLang(lang === 'en' ? 'pt' : 'en')}
        aria-label={`${t.langLabel}: ${lang === 'en' ? 'Português' : 'English'}`}
        title={`${t.langLabel}: ${lang === 'en' ? 'Português' : 'English'}`}
      >
        {lang === 'en' ? 'PT' : 'EN'}
      </button>

      <button
        type="button"
        className="topbar-btn"
        data-action="cycle-theme"
        onClick={cycleMode}
        aria-label={`${t.themeLabel}: ${t.themeModes[mode]}`}
        title={`${t.themeLabel}: ${t.themeModes[mode]}`}
      >
        <span className="btn-icon" aria-hidden="true">
          ◐
        </span>
        <span className="btn-label theme-mode">{t.themeModes[mode]}</span>
      </button>

      <button
        type="button"
        className="topbar-btn export-btn"
        data-action="export"
        onClick={() => window.print()}
        title={t.printHint}
      >
        {t.exportLabel}
      </button>
    </header>
  )
}
