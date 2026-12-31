import type { Lang } from '../types/resume'
import { resumes } from '../data/resume'
import { ui } from '../data/ui'
import { approachPillars } from '../lib/outline'

type Props = {
  lang: Lang
  activeId: string
  open: boolean
  onClose: () => void
}

function OutlineLink({
  id,
  label,
  activeId,
  onClose,
  sub,
}: {
  id: string
  label: string
  activeId: string
  onClose: () => void
  sub?: boolean
}) {
  return (
    <a
      href={`#${id}`}
      className={`outline-item${sub ? ' sub' : ''}`}
      aria-current={activeId === id ? 'true' : undefined}
      onClick={onClose}
    >
      {label}
    </a>
  )
}

/** Left outline: sections + sub-items (each job, each pillar), scroll-spy. */
export function Sidebar({ lang, activeId, open, onClose }: Props) {
  const t = ui[lang]
  const resume = resumes[lang]
  const pillars = approachPillars(lang)
  const link = { activeId, onClose }

  return (
    <nav
      id="sidebar"
      className={`sidebar screen-only${open ? ' is-open' : ''}`}
      aria-label={t.outlineTitle}
    >
      <div className="outline-title">{t.outlineTitle}</div>

      <OutlineLink id="overview" label={t.sections.overview} {...link} />

      <OutlineLink id="experience" label={t.sections.experience} {...link} />
      {resume.experience.map((job) => (
        <OutlineLink
          key={job.id}
          id={job.id}
          label={job.company}
          sub
          {...link}
        />
      ))}

      <OutlineLink id="approach" label={t.sections.approach} {...link} />
      {pillars.map((pillar) => (
        <OutlineLink
          key={pillar.id}
          id={pillar.id}
          label={pillar.title}
          sub
          {...link}
        />
      ))}

      <OutlineLink id="projects" label={t.sections.projects} {...link} />
      <OutlineLink id="skills" label={t.sections.skills} {...link} />
      <OutlineLink id="education" label={t.sections.education} {...link} />
    </nav>
  )
}
