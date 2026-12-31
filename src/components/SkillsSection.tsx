import type { Lang, Resume } from '../types/resume'
import { ui } from '../data/ui'

type Props = {
  resume: Resume
  lang: Lang
}

/** Skills: all groups inline (Featured first); keywords kept for auto-readers. */
export function SkillsSection({ resume, lang }: Props) {
  const t = ui[lang]
  return (
    <section id="skills" className="section" aria-label={t.sections.skills}>
      <h2 className="section-title">{t.sections.skills}</h2>

      <div className="skills-groups">
        {resume.skills.map((group) => (
          <div key={group.label} className="skill-group">
            <span className="skill-label">{group.label}</span>
            <p className="skill-value">{group.value}</p>
          </div>
        ))}
      </div>

      <span className="skills-keywords">{resume.skillsKeywords}</span>
    </section>
  )
}
