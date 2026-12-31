import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { Lang } from '../types/resume'
import { resumes } from '../data/resume'
import { ui } from '../data/ui'
import { buildSearchIndex, searchEntries } from '../lib/search'
import type { SearchEntry } from '../lib/search'
import approachEn from '../../docs/ENGINEERING_APPROACH.md?raw'
import approachPt from '../../docs/ENGINEERING_APPROACH.pt-BR.md?raw'

type Props = {
  lang: Lang
  open: boolean
  onClose: () => void
  onJump: (anchor: string) => void
}

const OPTION_ID = 'search-option'

/** Body window around the first match (or the start when the title matched). */
function snippet(text: string, query: string): string {
  const at = text.toLowerCase().indexOf(query.trim().toLowerCase())
  const start = at <= 40 ? 0 : at - 40
  const end = start + 120
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`
}

/**
 * ⌘K search dialog: combobox input + listbox results (aria-activedescendant).
 * Focus moves to the input on open and back to the trigger on close; the
 * input is the only focusable control, so Tab stays inside (simple trap).
 */
export function SearchModal({ lang, open, onClose, onJump }: Props) {
  const t = ui[lang]
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const entries = useMemo(() => {
    const approachText = lang === 'pt' ? approachPt : approachEn
    // Localize section labels (and section-key titles) so they display and
    // match in the UI language.
    return buildSearchIndex(resumes[lang], approachText).map((entry) => {
      const label =
        t.sections[entry.section as keyof typeof t.sections] ?? entry.section
      return {
        ...entry,
        section: label,
        title: entry.title === entry.section ? label : entry.title,
      }
    })
  }, [lang, t])

  const results = useMemo(() => searchEntries(entries, query), [entries, query])
  const activeIndex =
    results.length > 0 ? Math.min(active, results.length - 1) : 0

  // Open: reset, focus the input, lock body scroll. Close: restore both.
  useEffect(() => {
    if (!open) return
    const previous =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    setQuery('')
    setActive(0)
    inputRef.current?.focus()
    const body = document.body
    const previousOverflow = body.style.overflow
    body.style.overflow = 'hidden'
    return () => {
      body.style.overflow = previousOverflow
      previous?.focus()
    }
  }, [open])

  // Keep the active option visible while navigating with ↑/↓. Instant
  // ('nearest', no smooth behavior) so it also respects reduced motion.
  useEffect(() => {
    if (!open || results.length === 0) return
    document
      .getElementById(`${OPTION_ID}-${activeIndex}`)
      ?.scrollIntoView({ block: 'nearest' })
  }, [open, activeIndex, results])

  if (!open) return null

  const jump = (entry: SearchEntry) => onJump(entry.anchor)

  const onInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => (Math.min(i, results.length - 1) + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive(
        (i) =>
          (Math.min(i, results.length - 1) - 1 + results.length) %
          results.length,
      )
    } else if (e.key === 'Enter') {
      e.preventDefault()
      jump(results[activeIndex])
    }
  }

  const onDialogKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'Tab') {
      // Simple focus trap: keep focus on the input (the only control).
      e.preventDefault()
      inputRef.current?.focus()
    }
  }

  return (
    <div className="search-overlay screen-only" onClick={onClose}>
      <div
        className="search-modal"
        role="dialog"
        aria-modal="true"
        aria-label={t.searchOpen}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onDialogKeyDown}
      >
        <input
          ref={inputRef}
          data-action="search-input"
          className="search-input"
          type="text"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls="search-results-list"
          aria-activedescendant={
            results.length > 0 ? `${OPTION_ID}-${activeIndex}` : undefined
          }
          aria-autocomplete="list"
          aria-label={t.searchPlaceholder}
          placeholder={t.searchPlaceholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={onInputKeyDown}
          autoComplete="off"
          spellCheck={false}
        />

        {query.trim() !== '' && results.length === 0 && (
          <p className="search-empty">{t.searchNoResults}</p>
        )}

        {results.length > 0 && (
          <ul
            id="search-results-list"
            className="search-results"
            role="listbox"
            aria-label={t.searchResultsLabel}
          >
            {results.map((entry, i) => (
              <li
                key={`${entry.anchor}:${entry.title}`}
                id={`${OPTION_ID}-${i}`}
                role="option"
                aria-selected={i === activeIndex}
                data-action="search-result"
                data-anchor={entry.anchor}
                className="search-result"
                onClick={() => jump(entry)}
                onMouseEnter={() => setActive(i)}
              >
                <span className="search-result-head">
                  <span className="search-result-title">{entry.title}</span>
                  <span className="search-result-section">{entry.section}</span>
                </span>
                <span className="search-result-snippet">
                  {snippet(entry.text, query)}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="search-hint" aria-hidden="true">
          {t.searchHint}
        </div>
      </div>
    </div>
  )
}
