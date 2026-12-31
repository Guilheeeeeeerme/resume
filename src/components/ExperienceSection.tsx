import type { Lang, Resume } from '../types/resume'
import { ui } from '../data/ui'

type Props = {
  resume: Resume
  lang: Lang
}

/** Experience: every role fully expanded — all highlights + extended inline. */
export function ExperienceSection({ resume, lang }: Props) {
  const t = ui[lang]
  return (
    <section id="experience" className="section" aria-label={t.sections.experience}>
      <h2 className="section-title">{t.sections.experience}</h2>

      {resume.experience.map((job) => (
        <article key={job.id} id={job.id} className="job">
          <div className="job-header">
            <h3 className="job-company">{job.company}</h3>
            <span className="job-date">{job.dates}</span>
          </div>
          <p className="job-title">{job.title}</p>

          <ul className="job-highlights">
            {job.printHighlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          {job.extendedHighlights.length > 0 && (
            <ul className="job-highlights job-extended">
              {job.extendedHighlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}

          <p className="stack">{job.technologies.join(' · ')}</p>
        </article>
      ))}
    </section>
  )
}
