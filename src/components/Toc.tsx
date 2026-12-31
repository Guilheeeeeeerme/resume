import type { Lang } from '../types/resume'
import { ui } from '../data/ui'
import { SECTION_IDS } from '../lib/outline'

type Props = {
  lang: Lang
  /** Active top-level section (sub-items already mapped to their parent). */
  activeId: string
}

/** Right-hand "On this page": first-level sections, scroll-spy. */
export function Toc({ lang, activeId }: Props) {
  const t = ui[lang]
  return (
    <nav className="toc screen-only" aria-label={t.tocTitle}>
      <div className="toc-title">{t.tocTitle}</div>
      {SECTION_IDS.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          className="toc-item"
          aria-current={activeId === id ? 'true' : undefined}
        >
          {t.sections[id]}
        </a>
      ))}
    </nav>
  )
}
