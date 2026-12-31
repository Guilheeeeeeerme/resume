import type { Lang, Resume } from '../types/resume'
import { ui } from '../data/ui'

type Props = {
  resume: Resume
  lang: Lang
}

/**
 * Formal independent print document (spec §8). Hidden on screen
 * (`print-only`), rendered by print.css as a one-column résumé:
 * header → summary → highlights → full experience → projects → skills →
 * education → languages → version footer. The Engineering Approach is
 * deliberately NOT part of this document.
 */
export function PrintDocument({ resume, lang }: Props) {
  const t = ui[lang]
  const printedOn = new Date().toLocaleDateString(
    lang === 'pt' ? 'pt-BR' : 'en-US',
    { month: 'short', day: 'numeric', year: 'numeric' },
  )

  return (
    <div className="print-document print-only">
      <header className="print-header">
        <h1 className="print-name">{resume.name}</h1>
        <p className="print-headline">{resume.headline}</p>
        <p className="print-contact">
          {resume.contact.map((item, index) => (
            <span key={item.label}>
              {index > 0 && <span aria-hidden="true"> · </span>}
              {item.href ? (
                <a href={item.href}>{item.printLabel ?? item.label}</a>
              ) : (
                (item.printLabel ?? item.label)
              )}
            </span>
          ))}
        </p>
      </header>

      <section className="print-section print-summary">
        <p>{resume.summary}</p>
      </section>

      <section className="print-section print-highlights">
        <h2>{t.keyAchievementsTitle}</h2>
        <p className="print-most-amazing">
          <strong>{t.mostAmazingLabel}:</strong> {resume.mostAmazing}
        </p>
        <ul className="print-achievements">
          {resume.keyAchievements.map((achievement) => (
            <li key={achievement.title}>
              <strong>{achievement.title}</strong> — {achievement.description}
            </li>
          ))}
        </ul>
      </section>

      <section className="print-section">
        <h2>{t.sections.experience}</h2>
        {resume.experience.map((job) => (
          <article key={job.id} className="print-job">
            <div className="print-job-header">
              <h3>{job.company}</h3>
              <span className="print-job-date">{job.dates}</span>
            </div>
            <p className="print-job-title">{job.title}</p>
            <ul className="print-job-highlights">
              {[...job.printHighlights, ...job.extendedHighlights].map(
                (line) => (
                  <li key={line}>{line}</li>
                ),
              )}
            </ul>
            <p className="print-stack">{job.technologies.join(' · ')}</p>
          </article>
        ))}
      </section>

      <section className="print-section">
        <h2>{t.sections.projects}</h2>
        {resume.projects.map((project) => (
          <article key={project.id} className="print-project">
            <h3>
              {project.name}{' '}
              <span className="print-project-tagline">— {project.tagline}</span>
            </h3>
            <p className="print-project-summary">{project.summary}</p>
            <p className="print-project-urls">
              <a href={project.href}>{project.href}</a>
              {' · '}
              <a href={project.repoHref}>{project.repoHref}</a>
            </p>
          </article>
        ))}
      </section>

      <section className="print-section">
        <h2>{t.sections.skills}</h2>
        <div className="print-skills">
          {resume.skills.map((group) => (
            <p key={group.label} className="print-skill">
              <strong>{group.label}:</strong> {group.value}
            </p>
          ))}
        </div>
      </section>

      <div className="print-tail">
        <section className="print-section">
          <h2>{t.educationTitle}</h2>
          <ul className="print-education">
            {resume.education.map((entry) => (
              <li key={entry.degree}>
                <strong>{entry.degree}</strong>
                <span className="print-edu-school">
                  {entry.school}
                  {entry.dates ? ` · ${entry.dates}` : ''}
                </span>
                {entry.note && (
                  <span className="print-edu-note">{entry.note}</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="print-section">
          <h2>{t.languagesTitle}</h2>
          <p className="print-languages">
            {resume.languages
              .map((language) => `${language.name} (${language.level})`)
              .join(' · ')}
          </p>
        </section>

        <footer className="print-footer">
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
      </div>
    </div>
  )
}
