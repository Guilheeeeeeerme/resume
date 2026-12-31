import type { Resume } from '../types/resume'
import { slugify } from './outline'

export type SearchEntry = {
  anchor: string
  title: string
  section: string
  text: string
}

/** Strip Markdown syntax so queries match the words as rendered. */
function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]*)\]\(([^)]*)\)/g, '$1 $2')
    .replace(/[#*_`>]/g, '')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Approach entries derived from the canonical Markdown: one per pillar
 * (first five `## ` headings, same anchors ApproachSection renders) plus a
 * section entry carrying the intro and the unanchored workflow references.
 */
function approachEntries(approachText: string): SearchEntry[] {
  const headings = [...approachText.matchAll(/^## (.+)$/gm)]
  const sectionTitle = /^# (.+)$/m.exec(approachText)?.[1].trim() ?? 'approach'

  const entries: SearchEntry[] = headings.slice(0, 5).map((heading, i) => {
    const title = heading[1].trim()
    const start = (heading.index ?? 0) + heading[0].length
    const end = headings[i + 1]?.index ?? approachText.length
    return {
      anchor: slugify(title),
      title,
      section: 'approach',
      text: plainText(approachText.slice(start, end)),
    }
  })

  const introEnd = headings[0]?.index ?? approachText.length
  const tailStart = headings[5]?.index ?? approachText.length
  entries.push({
    anchor: 'approach',
    title: sectionTitle,
    section: 'approach',
    text: plainText(
      approachText.slice(0, introEnd) + approachText.slice(tailStart),
    ),
  })
  return entries
}

/**
 * Search index over the whole knowledge base. `section` is a section key
 * (SECTION_IDS); SearchModal localizes it for display and matching. Entries
 * whose title is the section key itself display the localized section name.
 */
export function buildSearchIndex(
  resume: Resume,
  approachText: string,
): SearchEntry[] {
  const entries: SearchEntry[] = [
    {
      anchor: 'overview',
      title: resume.name,
      section: 'overview',
      text: [
        resume.headline,
        resume.location,
        resume.summary,
        resume.mostAmazing,
        ...resume.keyAchievements.flatMap((a) => [a.title, a.description]),
        ...resume.contact.map((c) => c.label),
        ...resume.links.map((l) => `${l.label} ${l.href}`),
      ].join('\n'),
    },
  ]

  for (const job of resume.experience) {
    entries.push({
      anchor: job.id,
      title: job.company,
      section: 'experience',
      text: [
        job.title,
        job.dates,
        ...job.printHighlights,
        ...job.extendedHighlights,
        job.technologies.join(' · '),
      ].join('\n'),
    })
  }

  entries.push(...approachEntries(approachText))

  for (const project of resume.projects) {
    entries.push({
      anchor: project.id,
      title: project.name,
      section: 'projects',
      text: [project.tagline, project.summary, project.href, project.repoHref].join(
        '\n',
      ),
    })
  }

  for (const group of resume.skills) {
    entries.push({
      anchor: 'skills',
      title: group.label,
      section: 'skills',
      text: group.value,
    })
  }
  entries.push({
    anchor: 'skills',
    title: 'skills',
    section: 'skills',
    text: resume.skillsKeywords,
  })

  for (const edu of resume.education) {
    entries.push({
      anchor: 'education',
      title: edu.degree,
      section: 'education',
      text: [edu.school, edu.dates, edu.details, edu.note]
        .filter(Boolean)
        .join('\n'),
    })
  }
  for (const language of resume.languages) {
    entries.push({
      anchor: 'education',
      title: language.name,
      section: 'education',
      text: language.level,
    })
  }

  return entries
}

/**
 * Case-insensitive substring search, ranked title > section > body.
 * Empty (or whitespace-only) query returns []. Stable sort keeps the
 * reading order within each rank.
 */
export function searchEntries(
  entries: SearchEntry[],
  query: string,
): SearchEntry[] {
  const q = query.trim().toLowerCase()
  if (!q) return []

  const ranked: { entry: SearchEntry; rank: number }[] = []
  for (const entry of entries) {
    const rank = entry.title.toLowerCase().includes(q)
      ? 3
      : entry.section.toLowerCase().includes(q)
        ? 2
        : entry.text.toLowerCase().includes(q)
          ? 1
          : 0
    if (rank > 0) ranked.push({ entry, rank })
  }
  ranked.sort((a, b) => b.rank - a.rank)
  return ranked.map((r) => r.entry)
}
