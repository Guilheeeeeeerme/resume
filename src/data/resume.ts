import type { Lang, Resume } from '../types/resume'
import { resumeEn } from './resume.en'
import { resumePt } from './resume.pt'

/**
 * Bilingual factual source for résumé + Toptal-aligned copy.
 * Approved copy (2026-12-31): docs/superpowers/copy-review/2026-12-31-copy-approval.md
 * printHighlights + extendedHighlights → screen and PDF
 * projects → public NDA-safe demos (Made, not Did)
 */
export const resumes: Record<Lang, Resume> = { en: resumeEn, pt: resumePt }

/** Transitional alias so the current App keeps building until Task 3. */
export const resume = resumeEn
