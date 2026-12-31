import type { Lang, Resume } from '../types/resume'
import { ui } from '../data/ui'

type Props = {
  resume: Resume
  lang: Lang
}

/** Education & Languages: all four entries (incl. Regina exchange) + languages. */
export function EducationSection({ resume, lang }: Props) {
  const t = ui[lang]
  return (
    <section id="education" className="section" aria-label={t.sections.education}>
      <h2 className="section-title">{t.sections.education}</h2>

      <ul className="edu-list">
        {resume.education.map((entry) => (
          <li key={entry.degree} className="edu">
            <strong className="edu-degree">{entry.degree}</strong>
            <span className="edu-school">
              {entry.school}
              {entry.dates ? ` · ${entry.dates}` : ''}
            </span>
            {entry.note && <p className="edu-note">{entry.note}</p>}
          </li>
        ))}
      </ul>

      <h3 className="block-title">{t.languagesTitle}</h3>
      <ul className="lang-list">
        {resume.languages.map((language) => (
          <li key={language.name}>
            <strong>{language.name}</strong>
            <span className="lang-level">{language.level}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
