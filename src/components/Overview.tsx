import type { Lang, Resume } from '../types/resume'
import { ui } from '../data/ui'

type Props = {
  resume: Resume
  lang: Lang
}

/** Overview: identity, contact chips, summary, callout, compact achievements. */
export function Overview({ resume, lang }: Props) {
  const t = ui[lang]
  return (
    <section id="overview" className="section overview" aria-label={t.sections.overview}>
      <h1 className="name">{resume.name}</h1>
      <p className="headline">{resume.headline}</p>

      <ul className="contact-chips">
        {resume.contact.map((item) => {
          const external = item.href?.startsWith('http') ?? false
          return (
            <li key={item.label} className="chip">
              {item.href ? (
                <a
                  href={item.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                >
                  {item.label}
                </a>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          )
        })}
      </ul>

      <p className="summary">{resume.summary}</p>

      <div className="callout most-amazing">
        <span className="callout-icon" aria-hidden="true">
          ⭐
        </span>
        <p className="callout-body">
          <strong>{t.mostAmazingLabel}:</strong> {resume.mostAmazing}
        </p>
      </div>

      <div className="achievements-block">
        <h2 className="block-title">{t.keyAchievementsTitle}</h2>
        <ul className="achievements-list">
          {resume.keyAchievements.map((a) => (
            <li key={a.title} className="achievement">
              <strong className="achievement-title">{a.title}</strong>
              <p className="achievement-desc">{a.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
