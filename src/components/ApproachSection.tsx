import type { ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import type { Lang } from '../types/resume'
import { ui } from '../data/ui'
import { slugify } from '../lib/outline'
import approachEn from '../../docs/ENGINEERING_APPROACH.md?raw'
import approachPt from '../../docs/ENGINEERING_APPROACH.pt-BR.md?raw'

type Props = {
  lang: Lang
}

function textOf(children: ReactNode): string {
  if (typeof children === 'string') return children
  if (Array.isArray(children)) return children.map(textOf).join('')
  return ''
}

// h1 → h2: the document title becomes the section heading.
function SectionTitle({ children }: { children?: ReactNode }) {
  return <h2 className="section-title">{children}</h2>
}

// h2 → h3: each pillar becomes an h3 carrying a stable anchor id.
function PillarHeading({ children }: { children?: ReactNode }) {
  return <h3 id={slugify(textOf(children))}>{children}</h3>
}

// Canonical heading demotion actually rendered by ReactMarkdown.
const headingComponents = { h1: SectionTitle, h2: PillarHeading }

/** Engineering Approach rendered from the canonical Markdown for the language. */
export function ApproachSection({ lang }: Props) {
  const source = lang === 'pt' ? approachPt : approachEn
  return (
    <section
      id="approach"
      className="engineering-approach screen-only"
      aria-label={ui[lang].sections.approach}
    >
      <ReactMarkdown components={headingComponents}>{source}</ReactMarkdown>
    </section>
  )
}
