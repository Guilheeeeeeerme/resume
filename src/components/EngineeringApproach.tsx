import ReactMarkdown from 'react-markdown'
import engineeringApproach from '../../docs/ENGINEERING_APPROACH.md?raw'

export function EngineeringApproach() {
  return (
    <section
      className="engineering-approach screen-only"
      aria-label="Engineering Approach"
    >
      <ReactMarkdown components={{ h1: 'h2', h2: 'h3' }}>
        {engineeringApproach}
      </ReactMarkdown>
    </section>
  )
}
