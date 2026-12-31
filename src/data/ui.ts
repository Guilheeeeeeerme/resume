import type { Lang } from '../types/resume'

/** UI chrome strings for the knowledge-base shell (Tasks 3–5). */
export type UiStrings = {
  docTitle: string
  searchOpen: string
  searchPlaceholder: string
  searchNoResults: string
  searchResultsLabel: string
  searchHint: string
  tocTitle: string
  outlineTitle: string
  exportLabel: string
  printHint: string
  skipLink: string
  sections: {
    overview: string
    experience: string
    approach: string
    projects: string
    skills: string
    education: string
  }
  footerPrintedOn: string
  footerLatest: string
  footerNote: string
  themeLabel: string
  themeModes: { system: string; light: string; dark: string }
  langLabel: string
  navToggleLabel: string
  mostAmazingLabel: string
  keyAchievementsTitle: string
  /** Print document only: Education and Languages are separate sections. */
  educationTitle: string
  languagesTitle: string
  demoLabel: string
  repoLabel: string
}

export const ui: Record<Lang, UiStrings> = {
  en: {
    docTitle: 'Résumé',
    searchOpen: 'Search',
    searchPlaceholder: 'Search the résumé…',
    searchNoResults: 'No results found.',
    searchResultsLabel: 'Search results',
    searchHint: '↑↓ navigate · Enter jump · Esc close',
    tocTitle: 'On this page',
    outlineTitle: 'Outline',
    exportLabel: 'Export PDF',
    printHint:
      'Export PDF opens the print dialog — the formal résumé fits as many pages as it needs (A4 or US Letter).',
    skipLink: 'Skip to content',
    sections: {
      overview: 'Overview',
      experience: 'Experience',
      approach: 'Engineering Approach',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education & Languages',
    },
    footerPrintedOn: 'Printed on',
    footerLatest: 'Latest version:',
    footerNote: 'Online version may be more up to date',
    themeLabel: 'Theme',
    themeModes: { system: 'System', light: 'Light', dark: 'Dark' },
    langLabel: 'Language',
    navToggleLabel: 'Toggle navigation',
    mostAmazingLabel: 'Most amazing',
    keyAchievementsTitle: 'Key Achievements',
    educationTitle: 'Education',
    languagesTitle: 'Languages',
    demoLabel: 'Live demo',
    repoLabel: 'Repository',
  },
  pt: {
    docTitle: 'Currículo',
    searchOpen: 'Buscar',
    searchPlaceholder: 'Buscar no currículo…',
    searchNoResults: 'Nenhum resultado encontrado.',
    searchResultsLabel: 'Resultados da busca',
    searchHint: '↑↓ navegar · Enter ir · Esc fechar',
    tocTitle: 'Nesta página',
    outlineTitle: 'Sumário',
    exportLabel: 'Exportar PDF',
    printHint:
      'Exportar PDF abre a caixa de diálogo de impressão — o currículo formal ocupa quantas páginas forem necessárias (A4 ou US Letter).',
    skipLink: 'Pular para o conteúdo',
    sections: {
      overview: 'Visão geral',
      experience: 'Experiência',
      approach: 'Abordagem de Engenharia',
      projects: 'Projetos',
      skills: 'Habilidades',
      education: 'Formação e Idiomas',
    },
    footerPrintedOn: 'Impresso em',
    footerLatest: 'Versão mais recente:',
    footerNote: 'A versão online pode estar mais atualizada',
    themeLabel: 'Tema',
    themeModes: { system: 'Sistema', light: 'Claro', dark: 'Escuro' },
    langLabel: 'Idioma',
    navToggleLabel: 'Alternar navegação',
    mostAmazingLabel: 'Mais impressionante',
    keyAchievementsTitle: 'Principais conquistas',
    educationTitle: 'Formação',
    languagesTitle: 'Idiomas',
    demoLabel: 'Demo ao vivo',
    repoLabel: 'Repositório',
  },
}
