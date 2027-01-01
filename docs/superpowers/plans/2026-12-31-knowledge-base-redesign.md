# Knowledge-Base Resume Redesign — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reconstruir o site do resume como knowledge base read-only de leitura direta (Notion neutral, EN/PT, claro/escuro, busca ⌘K) e o Export PDF como documento formal independente, sem perder nenhuma informação aprovada.

**Architecture:** Documento único renderizado de uma vez a partir de um modelo factual bilíngue (`resumes: Record<Lang, Resume>`); navegação (sidebar-índice, TOC, busca) é auxiliar com scroll-spy e âncoras. O PDF sai de um componente formal dedicado (`PrintDocument`), oculto na tela, estilizado por `print.css` próprio; Engineering Approach continua consumido diretamente dos Markdowns canônicos (EN + PT).

**Tech Stack:** React 19, TypeScript 6, Vite 8, react-markdown, Playwright, node:test, oxlint, GitHub Actions/Pages. Sem dependências novas, sem upgrades.

**Spec:** `docs/superpowers/specs/2026-12-31-knowledge-base-redesign-design.md`

**Repo alvo:** `Guilheeeeeeerme/resume` — todas as tarefas em `C:\Users\ferre\Code\resume` (worktree isolado criado na execução via using-git-worktrees).

## Global Constraints

- Site e PDF em EN e PT; documentação de decisões e este plano em pt-BR.
- Headline exata nos dois idiomas: `Software Engineer · Agent-Ready Systems`.
- EN: localização `Brazil`, períodos `Sep 2026 – Present` e `Apr 2024 – Aug 2026` verbatim. PT: `Brasil`, `Set 2026 – Atual`, `Abr 2024 – Ago 2026` (decisão do Gui). Títulos de cargo em inglês nos dois idiomas.
- Toptal empregadora, título `Software Engineer · FDE & AI Systems`; sem `contract`/`freelance`/`confidential client`; cliente não identificado; cronologia não expandida.
- Resultados recentes qualitativos, sem números; Argus sem `offline eval` nem `verified live provider`.
- URLs de demo: `https://promptdesk.gflab.dev`, `https://app.argus.gflab.dev`, `https://app.concurseria.gflab.dev`; repo Concurseria segue `Guilheeeeeeerme/quizzeira`.
- `docs/ENGINEERING_APPROACH.md` (EN) e `docs/ENGINEERING_APPROACH.pt-BR.md` (PT) são canônicos, consumidos via import `?raw` + ReactMarkdown; sem copy duplicada em TypeScript.
- Plugins/frameworks de workflow (EGM, Superpowers, Matt Pocock Skills) só nos documentos detalhados, nunca em `resume.*.ts`.
- Leitura direta: todo o conteúdo visível sem clique; nenhum `<details>` fechado por padrão; navegação só auxiliar.
- Copy nova exige **gate de aprovação pessoal do Gui (Task 1)** antes de fixar validações/UI.
- PDF: uma coluna formal, idioma segue a UI, sem limite fixo de páginas, Approach fora, todos os fatos dentro (extendedHighlights, intercâmbio de Regina, summaries de projetos, Key Achievements, mostAmazing).
- Não alterar LinkedIn/plataformas; não publicar contexto privado; não fazer upgrades de toolchain nem `npm audit fix`.
- Stack e fluxo de deploy preservados; `index.html` corrigido para o posicionamento aprovado.
- Plano commitado em `main` antes da execução (worktree nasce com ele); ao marcar steps concluídos, incluir a atualização do plano no commit da tarefa.

## Review Focus

1. **Perda de informação** entre copy antiga→nova, EN↔PT e site↔PDF: cada empresa, período, capacidade de projeto, formação (incl. Regina), idioma e canal de contato sobrevive. → Task 1 (asserções de preservação) e Task 5 (completude do DOM de impressão).
2. **Navegação forçada / conteúdo colapsado**: leitor deve ver as 6 experiências completas, 5 pilares e todos os grupos de skills sem nenhum clique. → Task 3 (`screen-validate.mjs`).
3. **Vazamento de divulgação**: termos privados (valores somente do vault) não entram em nenhum arquivo público. → Task 1 (forbidden terms) e Task 6 (scan final).
4. **Cromo de tela no PDF / Approach no papel / quebra no meio de bullet**: impressão mostra só o documento formal, blocos íntegros. → Task 5 (`print-validate.mjs` + inspeção visual).
5. **Estado de idioma/tema/URL e overflow mobile**: `?lang=pt` compartilhável, escolha persiste, tema persiste, drawer mobile sem overflow horizontal a 375px. → Tasks 2–3 (`screen-validate.mjs`).

---

### Task 1: Copy bilíngue aprovada (gate copy-first)

**Files:**
- Create: `src/data/resume.en.ts`, `src/data/resume.pt.ts`, `docs/ENGINEERING_APPROACH.pt-BR.md`, `docs/superpowers/copy-review/2026-12-31-copy-approval.md`
- Modify: `src/data/resume.ts`, `src/types/resume.ts`, `scripts/content-validate.mjs`, `docs/superpowers/plans/2026-12-31-knowledge-base-redesign.md`

**Interfaces:**
- Consumes: conteúdo factual atual de `src/data/resume.ts` (fonte da preservação) e spec §§7.4–7.5.
- Produces: `type Lang = 'en' | 'pt'` (src/types/resume.ts); `resumeEn: Resume`, `resumePt: Resume`; `resumes: Record<Lang, Resume>` e `resume` (alias transitório de `resumeEn`) em `src/data/resume.ts`; documento canônico PT com os 5 pilares.

- [x] **Step 1: Redigir a copy para aprovação**

Produzir `docs/superpowers/copy-review/2026-12-31-copy-approval.md` com: (a) copy EN reescrita de todos os campos de texto (summary, mostAmazing, keyAchievements, printHighlights + extendedHighlights das 6 experiências, summaries/taglines de projetos, skills values se necessário), lado a lado com o texto atual; (b) tradução PT completa; (c) rascunho do `ENGINEERING_APPROACH.pt-BR.md` (intro + 5 pilares + workflow references, espelhando o EN); (d) checklist de preservação fato a fato (empresas, datas, capacidades, formação incl. Regina, idiomas, contatos, URLs gflab). Regras: nenhum fato/número/capacidade some; datas/local traduzidos só no PT; headline e títulos de cargo em inglês; plugins só no Approach. Copiar o review para o vault (`Projetos\Resume\docs\superpowers\copy-review\`).

- [x] **Step 2: Gate — aprovação pessoal do Gui**

Apresentar o review ao Gui e aguardar aprovação explícita (ou incorporar ajustes e reapresentar). Registrar a aprovação com data no documento. **Nenhum step seguinte começa sem o aval.**

- [x] **Step 3: Escrever a validação falhando**

Atualizar `scripts/content-validate.mjs`: ler `resume.en.ts` e `resume.pt.ts` (helper `entrySource(id, source)` por arquivo); manter todas as exclusões atuais aplicadas a ambos; requerer por idioma as strings exatas das Global Constraints; requerer em ambos: 6 ids de experiência, 3 nomes de projetos + URLs gflab + repoHref quizzeira, 4 formações (incl. `University of Regina`), `English`/`Fluent` e `Portuguese`/`Native` (PT: `Inglês`/`Fluente`, `Português`/`Nativo`), telefone e e-mail; palavras-chave de capacidade que devem sobreviver por projeto (EN: `bounded context`, `screened outputs`, `health-checked`, `camera ingestion`, `VLM`, `Eval publish gate`; PT: equivalentes aprovados no review); `docs/ENGINEERING_APPROACH.pt-BR.md` existe com os 5 títulos de pilar PT aprovados no review + `Elephant-Goldfish Model`, `Superpowers`, `Matt Pocock Skills`, `Obsidian`, `Slack`; plugins ausentes dos dois data files; `index.html` ainda não é checado aqui (Task 2). Manter checks de README/START_HERE/OUTSOURCING existentes.

Run: `npm run content:test` → Expected: FAIL (arquivos bilíngues e doc PT não existem).

- [x] **Step 4: Implementar o conteúdo aprovado**

Criar `resume.en.ts`/`resume.pt.ts` com a copy aprovada (tipo `Resume` inalterado; remover `screenOnly: true` do intercâmbio — todos os fatos entram em tela e PDF; manter o campo opcional no tipo). `src/types/resume.ts`: adicionar `export type Lang = 'en' | 'pt'`. `src/data/resume.ts`: `export const resumes: Record<Lang, Resume> = { en: resumeEn, pt: resumePt }` + `export const resume = resumeEn` (transitório até Task 3). Criar `docs/ENGINEERING_APPROACH.pt-BR.md` aprovado.

- [x] **Step 5: Verificar**

Run: `npm run content:test` → PASS. Run: `npm run build` → PASS. Run: `npm run lint` → PASS.

- [x] **Step 6: Commit**

```bash
git add docs/superpowers/plans/2026-12-31-knowledge-base-redesign.md docs/superpowers/copy-review/2026-12-31-copy-approval.md src/data/resume.en.ts src/data/resume.pt.ts src/data/resume.ts src/types/resume.ts docs/ENGINEERING_APPROACH.pt-BR.md scripts/content-validate.mjs
git commit -m "add approved bilingual resume copy"
```

### Task 2: Fundação de idioma + metadados estáticos

**Files:**
- Create: `src/hooks/useLang.ts`, `src/data/ui.ts`, `scripts/screen-validate.mjs`
- Modify: `index.html`, `src/App.tsx` (mínimo: consumir useLang p/ `document.lang`), `scripts/content-validate.mjs`, `package.json`

**Interfaces:**
- Consumes: `Lang`, `resumes` (Task 1).
- Produces: `useLang(): { lang: Lang; setLang(next: Lang): void }` — resolve `?lang=` > localStorage(`resume-lang`) > `'en'`; persiste escolha; sincroniza `document.documentElement.lang` e o query param sem recarregar. `ui: Record<Lang, UiStrings>` com campos: `docTitle`, `searchOpen`, `searchPlaceholder`, `searchNoResults`, `tocTitle`, `outlineTitle`, `exportLabel`, `printHint`, `skipLink`, `sections: { overview, experience, approach, projects, skills, education }`, `footerPrintedOn`, `footerLatest`, `footerNote`, `themeLabel`, `langLabel`. `npm run screen:test` = `node scripts/screen-validate.mjs`.

- [x] **Step 1: Escrever o teste falhando de idioma/metadados**

Criar `scripts/screen-validate.mjs` (Playwright, padrão do `print-validate.mjs`, base `http://127.0.0.1:4173/resume/`): (a) título da aba = meta title aprovado; (b) `?lang=pt` → `document.documentElement.lang === 'pt'` e headline ainda EN; (c) trocar idioma via controle `[data-action="set-lang"]` persiste em localStorage e sobrevive a reload sem query; (d) `?lang=` inválido cai em `en`. Adicionar ao `content-validate.mjs`: `index.html` contém o title e a meta description aprovados de `resume.meta` e OG correspondente; ausência do texto antigo `AI Systems` no `<title>`. Adicionar `"screen:test": "node scripts/screen-validate.mjs"` ao package.json.

Run (preview no ar): `npm run screen:test` → Expected: FAIL. Run: `npm run content:test` → FAIL (title antigo).

- [x] **Step 2: Implementar fundação**

`index.html`: title/description/OG com os valores aprovados de `resume.meta` (EN). `useLang` e `ui.ts` conforme Interfaces. App: montar `useLang` e aplicar `document.lang`; renderizar um controle provisório `data-action="set-lang"` (botão simples EN/PT) para o teste comportamental — o TopBar definitivo vem na Task 3.

- [x] **Step 3: Verificar**

Run: `npm run content:test` → PASS. Run: `npm run build` → PASS. Preview no ar; `npm run screen:test` → PASS. `npm run lint` → PASS.

- [x] **Step 4: Commit**

```bash
git add index.html src/hooks/useLang.ts src/data/ui.ts src/App.tsx scripts/screen-validate.mjs scripts/content-validate.mjs package.json
git commit -m "add language foundation and corrected static metadata"
```

### Task 3: Documento de leitura completo (shell + seções)

**Files:**
- Create: `src/components/TopBar.tsx`, `Sidebar.tsx`, `Toc.tsx`, `Overview.tsx`, `ExperienceSection.tsx`, `ApproachSection.tsx`, `ProjectsSection.tsx`, `SkillsSection.tsx`, `EducationSection.tsx`, `src/hooks/useScrollSpy.ts`
- Modify: `src/App.tsx` (reescrito), `src/styles/screen.css` (reconstruído), `src/components/EngineeringApproach.tsx` (vira base do ApproachSection bilíngue ou é substituído), `src/components/JsonLd.tsx` (por idioma), `scripts/content-validate.mjs`, `scripts/screen-validate.mjs`
- Delete: componentes antigos substituídos (`Header`, `Summary`, `Experience`, `ExperienceItem`, `KeyAchievements`, `Projects`, `Skills`, `Education`, `Languages`, `ThemeToggle`, `PrintButton` — o que não for reutilizado)

**Interfaces:**
- Consumes: `useLang`, `ui`, `resumes` (Tasks 1–2); `useTheme` existente.
- Produces: âncoras estáveis `#overview #experience #toptal #machinemetrics #creed-mariner #b2ml #rzx #saskpower #approach #projects #skills #education`; `useScrollSpy(ids: string[]): string` (IntersectionObserver); `TopBar({ lang, setLang, mode, cycleMode, onSearchOpen })` com `data-action="set-lang"`, `data-action="cycle-theme"`, `data-action="open-search"`, `data-action="export"` (export chama `window.print()`; hint de até quantas páginas forem necessárias); `Sidebar({ lang, activeId })` (drawer mobile via botão `data-action="toggle-nav"`, classe `is-open`); `Toc({ lang, activeId })`; ApproachSection importa `../../docs/ENGINEERING_APPROACH.md?raw` e `../../docs/ENGINEERING_APPROACH.pt-BR.md?raw`, seleciona por `lang`, classe `engineering-approach screen-only`, mapeamento h1→h2/h2→h3.

- [x] **Step 1: Estender os testes falhando**

`screen-validate.mjs`: (a) **leitura direta** — sem nenhum clique, os 6 `.job` existem, cada um com todos os seus bullets (contagem = dados), extended highlights visíveis, 5 pilares do Approach visíveis, 11 grupos de skills, 3 projetos, 4 formações incl. Regina; nenhum `<details>` no DOM; (b) scroll-spy: rolar até `#projects` marca item correspondente na sidebar (`aria-current="true"`); (c) clique em item da sidebar rola até a âncora; (d) mobile 375×812: `overflowX=false`, drawer abre/fecha via `data-action="toggle-nav"`; (e) desktop 1280: sidebar e TOC visíveis; (f) tema: `data-action="cycle-theme"` alterna `data-theme` e persiste; (g) PT: todos os textos de seção traduzidos, datas PT, headline EN. `content-validate.mjs`: imports `?raw` dos dois Markdowns no componente de Approach; `<ApproachSection` no App; classes `screen-only` no Approach; ausência de `screenOnly: true` nos data files.

Run: `npm run screen:test` → FAIL. Run: `npm run content:test` → FAIL.

- [x] **Step 2: Reconstruir tokens e shell**

`screen.css` reescrito com tokens da spec §7.3 (claro: #ffffff/#37352f/#787774/#e9e9e7/#fbfbfa/#f7f6f3; escuro: #191919/rgba(255,255,255,.86)/#252525/#2f2f2f), Inter, escala nome ~32px/seções ~20px/corpo 15–16px/entrelinha 1.6; grid do shell (topbar fixa, sidebar 240px, coluna de leitura ~720px, TOC 180px; <1024px sem TOC; <768px sidebar vira drawer). Skip-link, focus-visible, reduced-motion preservados. App compõe TopBar + Sidebar + main (todas as seções na ordem da spec §7.1) + Toc + footer; JsonLd por idioma.

- [x] **Step 3: Implementar seções**

Overview (nome, headline, chips de contato, summary, callout mostAmazing, Key Achievements compacto), ExperienceSection (6 experiências completas: header empresa/período, título, todos os highlights + extended inline, linha de tecnologias), ApproachSection (Markdown canônico por idioma), ProjectsSection (3 cards: nome, tagline, summary, links demo/repo), SkillsSection (11 grupos, Featured primeiro), EducationSection (4 formações incl. Regina + idiomas). Tudo renderizado de uma vez, sem collapses.

- [x] **Step 4: Verificar**

Run: `npm run content:test`, `npm run lint`, `npm run build` → PASS. Preview no ar; `npm run screen:test` → PASS. Inspeção visual manual (desktop/mobile × claro/escuro × EN/PT): leitura direta, scroll-spy, drawer, âncoras, sem overflow.

- [x] **Step 5: Commit**

```bash
git add -A src scripts/content-validate.mjs scripts/screen-validate.mjs
git commit -m "rebuild resume as direct-reading knowledge base"
```

### Task 4: Busca ⌘K

**Files:**
- Create: `src/lib/search.ts`, `src/components/SearchModal.tsx`
- Modify: `src/App.tsx`, `src/components/TopBar.tsx`, `src/styles/screen.css`, `scripts/screen-validate.mjs`

**Interfaces:**
- Consumes: `Resume`, `Lang`, `ui`, âncoras da Task 3; texto do Approach por idioma (raw imports).
- Produces: `type SearchEntry = { anchor: string; title: string; section: string; text: string }`; `buildSearchIndex(resume: Resume, approachText: string): SearchEntry[]`; `searchEntries(entries: SearchEntry[], query: string): SearchEntry[]` (substring case-insensitive, ranking: título > seção > corpo; query vazia → []); `SearchModal({ lang, open, onClose, onJump })` com `role="dialog"`, input `data-action="search-input"`, resultados `data-action="search-result"`, Enter/↑/↓ navegam, Esc fecha, ⌘K/Ctrl+K abre de qualquer lugar.

- [x] **Step 1: Escrever os testes falhando**

`screen-validate.mjs`: ⌘K abre o dialog; digitar `Toptal` lista resultado com âncora `#toptal`; Enter/clique rola até a seção e fecha; `Eval publish gate` encontra Concurseria; query sem match mostra `ui.searchNoResults`; Esc fecha; busca funciona em PT (ex.: `instrumentar` ou termo PT aprovado do Approach).

Run: `npm run screen:test` → FAIL.

- [x] **Step 2: Implementar busca**

`search.ts` puro (index derivado dos dados + Approach; sem dependência nova); `SearchModal` acessível (focus trap simples, aria-activedescendant); TopBar ganha botão que abre o modal; atalho global ⌘K/Ctrl+K.

- [x] **Step 3: Verificar**

Run: `npm run screen:test`, `npm run content:test`, `npm run lint`, `npm run build` → PASS.

- [x] **Step 4: Commit**

```bash
git add src/lib/search.ts src/components/SearchModal.tsx src/App.tsx src/components/TopBar.tsx src/styles/screen.css scripts/screen-validate.mjs
git commit -m "add cmd-k search across the knowledge base"
```

### Task 5: PDF formal independente

**Files:**
- Create: `src/components/PrintDocument.tsx`
- Modify: `src/styles/print.css` (reconstruído), `src/App.tsx`, `scripts/print-page-count.mjs`, `scripts/print-page-count.test.mjs`, `scripts/print-validate.mjs`, `scripts/content-validate.mjs`, `src/data/ui.ts` (printHint)

**Interfaces:**
- Consumes: `Resume`, `Lang`, `ui`, `resumes`.
- Produces: `PrintDocument({ resume, lang })` — raiz `.print-document.print-only`, uma coluna: cabeçalho (nome, headline, contato) → summary → destaques (mostAmazing + 3 keyAchievements) → Experience completa (6, todos os highlights + extended) → Projects (nome, tagline, summary condensado, URLs) → Skills (11 grupos) → Education (4, incl. Regina) → Languages → footer de versão. Classes de bloco `.print-job`, `.print-section` para quebras. `isPrintPageCountAllowed(pageCount)` → true para qualquer inteiro ≥ 1. `print-validate.mjs` valida **2 idiomas × 2 formatos** (`--lang=en|pt` opcional; default ambos), PDFs `resume-{format}-{lang}.pdf`.

- [x] **Step 1: Teste unitário falhando da regra de páginas**

Atualizar `scripts/print-page-count.test.mjs`: `null`, `0`, negativos, fracionários rejeitados; `1`, `2`, `3`, `5` aceitos.

Run: `node --test scripts/print-page-count.test.mjs` → FAIL (3 e 5 ainda rejeitados).

- [x] **Step 2: Implementar regra + PrintDocument + print.css**

`isPrintPageCountAllowed`: inteiro ≥ 1. `PrintDocument` conforme Interfaces. `print.css` reconstruído: `@page { size: letter; margin: 12mm }` (A4 via Playwright width/height), tinta grafite sobre branco, corpo ~9.5–10pt, entrelinha ~1.4; `.screen-only` e todo o cromo (`topbar/sidebar/toc/search`) ocultos; `.print-only` visível só em print; `.print-job li { break-inside: avoid }`, `.print-section h2 { break-after: avoid }`, `.print-job { break-inside: auto }` com header protegido (`break-after: avoid` no header). App renderiza `<PrintDocument resume={resumes[lang]} lang={lang} />` após o main.

- [x] **Step 3: Atualizar print-validate e content-validate**

`print-validate.mjs`: para cada idioma (setar `?lang=`) × formato: screenChecks (Approach visível na tela), printChecks (cromo oculto, Approach oculto, `.print-document` visível, `overflowX=false`), **completude**: texto do `.print-document` contém as 6 empresas, 4 formações incl. Regina, 3 projetos + capacidades, idiomas; pageCount ≥ 1. `content-validate.mjs`: `<PrintDocument` no App; classe `print-only`; `.print-document` não referencia o Approach.

Run: `node --test scripts/print-page-count.test.mjs` → PASS. Run: `npm run content:test` → PASS (após implementação). Build → PASS.

- [x] **Step 4: Validar PDFs reais**

Preview no ar. Run: `npm run print:a4` e `npm run print:letter` (cada um roda EN+PT). Expected: 4 PDFs, `pass=true`, sem overflow, cromo/Approach ocultos, completude ok. Inspeção visual dos 4: legível, quebras por bloco (nenhum bullet cortado, nenhum header órfão), sem página vazia final.

- [x] **Step 5: Commit**

```bash
git add src/components/PrintDocument.tsx src/styles/print.css src/App.tsx src/data/ui.ts scripts/print-page-count.mjs scripts/print-page-count.test.mjs scripts/print-validate.mjs scripts/content-validate.mjs
git commit -m "add formal independent print document"
```

### Task 6: Verificação completa, arquivo PDF e estado público

**Files:**
- Create: `versions/guilherme-ferreira-resume-2026-12-31-knowledge-base.pdf` (Letter EN verificado)
- Modify: `START_HERE.md`, `docs/PROFILE_DECISIONS.md`, `README.md`, `RESUME_CLARIFICATIONS.md` (se aplicável), `scripts/content-validate.mjs` (refs de estado), plano (checkboxes)

**Interfaces:**
- Consumes: tudo anterior. Produz: release preparado para revisão independente da branch inteira; deployment é controller-only após a revisão.

- [x] **Step 1: Verificação limpa**

Run em ordem: `npm ci`, `npm run content:test`, `npm run lint`, `npm run build`, `node --test scripts/print-page-count.test.mjs` → todos PASS.

- [x] **Step 2: PDFs + tela reais**

Preview no ar; `npm run print:a4`, `npm run print:letter`, `npm run screen:test` → PASS. Inspeção visual final desktop/mobile × claro/escuro × EN/PT + os 4 PDFs.

- [x] **Step 3: Arquivar PDF e atualizar estado público**

Copiar `print-output/resume-letter-en.pdf` para `versions/guilherme-ferreira-resume-2026-12-31-knowledge-base.pdf`. Atualizar `START_HERE.md` (estado do redesign, mapa de fontes incl. `resume.en/pt.ts`, `ENGINEERING_APPROACH.pt-BR.md`, comandos `screen:test`, próximos passos), `docs/PROFILE_DECISIONS.md` (decisões duráveis novas: bilíngue, leitura direta, PDF sem limite, datas PT), `README.md` (manutenção bilíngue, gate de copy). Sem contexto privado; sem claim de deployment não ocorrido. Atualizar refs de estado no content-validate se necessário.

- [x] **Step 4: Scan de divulgação + diff**

`npm run content:test`; scan de todos os arquivos públicos trackados por termos privados fornecidos somente do vault (não escrever os termos em scripts/plans/histórico). `git diff --check` + revisão do diff completo: sem vazamento, sem métricas não aprovadas, sem mudança de LinkedIn, sem modificação não relacionada.

- [x] **Step 5: Commit do release**

```bash
git add docs/superpowers/plans/2026-12-31-knowledge-base-redesign.md versions/guilherme-ferreira-resume-2026-12-31-knowledge-base.pdf START_HERE.md docs/PROFILE_DECISIONS.md README.md scripts/content-validate.mjs
git commit -m "prepare knowledge-base resume release"
```

- [x] **Step 6: Prontidão para revisão final**

`git status --short` → sem mudanças trackadas pendentes; `print-output/` ignorado. Reportar commit, evidências de teste e preocupações ao controller. **Não push/deploy** — o controller publica somente após a revisão independente da branch inteira e o fluxo de finishing.

## Controller-Only Deployment After Final Review

- [x] Revisão independente da branch inteira (gferreira-review) limpa; finishing workflow (gferreira-finish) integra em `main`.
- [x] Acompanhar `Deploy to GitHub Pages` até sucesso; verificar ao vivo: leitura direta completa, EN/PT, claro/escuro, busca, âncoras, Export PDF, ausência de conteúdo privado; DNS `app.argus.gflab.dev` / `app.concurseria.gflab.dev` criado pelo Gui (item operacional — pendente, registrado em START_HERE).
- [ ] Atualizar `START_HERE.md` / `docs/PROFILE_DECISIONS.md` / vault com o estado final verificado; commit + push; workflow documental até sucesso.
