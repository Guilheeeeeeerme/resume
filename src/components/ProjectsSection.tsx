import type { Lang, Resume } from '../types/resume'
import { ui } from '../data/ui'

type Props = {
  resume: Resume
  lang: Lang
}

/** Projects: three public demo cards — name, tagline, summary, demo + repo. */
export function ProjectsSection({ resume, lang }: Props) {
  const t = ui[lang]
  return (
    <section id="projects" className="section" aria-label={t.sections.projects}>
      <h2 className="section-title">{t.sections.projects}</h2>

      <div className="project-grid">
        {resume.projects.map((project) => (
          <article key={project.id} id={project.id} className="project-card">
            <h3 className="project-name">
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                {project.name}
              </a>
            </h3>
            <p className="project-tagline">{project.tagline}</p>
            <p className="project-summary">{project.summary}</p>
            <div className="project-links">
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                {t.demoLabel} ↗
              </a>
              <a
                href={project.repoHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.repoLabel} ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
