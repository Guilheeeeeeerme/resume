import type { Lang } from '../types/resume'
import approachEn from '../../docs/ENGINEERING_APPROACH.md?raw'
import approachPt from '../../docs/ENGINEERING_APPROACH.pt-BR.md?raw'

/** Top-level section anchors, in reading order (spec §7.1). */
export const SECTION_IDS = [
  'overview',
  'experience',
  'approach',
  'projects',
  'skills',
  'education',
] as const

export type Pillar = { id: string; title: string }

/** URL-safe slug; strips diacritics so PT headings get stable anchors. */
export function slugify(heading: string): string {
  return heading
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * The five pillars (first five `## ` headings) of the canonical Approach for
 * the active language. The sixth heading is "Workflow references".
 */
export function approachPillars(lang: Lang): Pillar[] {
  const source = lang === 'pt' ? approachPt : approachEn
  return [...source.matchAll(/^## (.+)$/gm)]
    .slice(0, 5)
    .map((m) => ({ id: slugify(m[1].trim()), title: m[1].trim() }))
}
