import { useEffect, useState } from 'react'

/**
 * Tracks the reading position across the given anchor ids (document order).
 * The active id is the last intersecting section/sub-item, so sub-items
 * (jobs, pillars) win over their parent section while they are on screen.
 */
export function useScrollSpy(ids: string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '')

  useEffect(() => {
    const visible = new Set<string>()

    const compute = () => {
      let next = ''
      for (const id of ids) {
        if (visible.has(id)) next = id
      }
      if (!next) {
        // Fallback for fast scrolls / gaps: last anchor above the reading line.
        // Also covers a short final section (e.g. Education): at maximum scroll
        // its top may never reach the reading line and it may not intersect the
        // observer band, so we still resolve it by position rather than leaving
        // the previous section marked active.
        for (const id of ids) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= 160) next = id
        }
        if (!next) next = ids[0] ?? ''
      }
      setActiveId((prev) => (prev === next ? prev : next))
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (entry.isIntersecting) visible.add(id)
          else visible.delete(id)
        }
        compute()
      },
      { rootMargin: '-80px 0px -45% 0px', threshold: 0 },
    )

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    elements.forEach((el) => observer.observe(el))
    compute()

    return () => observer.disconnect()
  }, [ids])

  return activeId
}
