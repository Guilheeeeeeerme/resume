# Guilherme Ferreira — Currículo

Site de currículo bilíngue (EN/PT) em React: knowledge base read-only de leitura direta, com temas claro/escuro/sistema, busca ⌘K e Export PDF formal sem limite fixo de páginas, publicado no GitHub Pages.

**Site público:** https://guilheeeeeeerme.github.io/resume/

## Recursos

- Leitura direta: documento único com todo o conteúdo visível sem clique; navegação (sidebar-índice, TOC, busca ⌘K/Ctrl+K) é auxiliar, com scroll-spy e âncoras.
- EN/PT: UI e conteúdo traduzidos; headline e títulos de cargo em inglês nos dois idiomas; datas e localização traduzidos só no PT. `?lang=pt` compartilhável; escolhas de idioma e tema persistidas.
- Temas claro, escuro ou do sistema (Notion neutral).
- Seção `Engineering Approach` renderizada diretamente dos Markdowns canônicos EN e PT.
- Export PDF formal e independente (`PrintDocument`), idioma segue a UI, sem limite fixo de páginas (hoje: EN 3 páginas, PT 4 páginas em A4 e US Letter).
- Modelo factual bilíngue tipado: `resumes: Record<Lang, Resume>` em `src/data/resume.ts`, composto por `src/data/resume.en.ts` e `src/data/resume.pt.ts`.

## Mapa das fontes canônicas

| Arquivo | Responsabilidade |
| --- | --- |
| `src/data/resume.ts` | Agregador bilíngue `resumes: Record<Lang, Resume>` consumido pelo site e pelo PDF. |
| `src/data/resume.en.ts` | Fatos EN renderizados no site e no PDF, incluindo `printHighlights` e `extendedHighlights`. |
| `src/data/resume.pt.ts` | Fatos PT renderizados no site e no PDF, incluindo `printHighlights` e `extendedHighlights`. |
| `docs/ENGINEERING_APPROACH.md` | Narrativa pública detalhada canônica EN; fonte única da seção `Engineering Approach` em EN. |
| `docs/ENGINEERING_APPROACH.pt-BR.md` | Narrativa pública detalhada canônica PT; fonte única da seção `Engineering Approach` em PT. |
| `docs/PROFILE_DECISIONS.md` | Decisões duráveis de posicionamento e limites de divulgação. |
| `START_HERE.md` | Estado público atual, mapa das fontes e comandos de verificação. |
| `RESUME_CLARIFICATIONS.md` | Somente dúvidas factuais publicáveis ainda abertas. |
| `OUTSOURCING_PLATFORMS.md` | Referência pública de alto nível para as fontes atuais. |
| `README.md` | Instruções de manutenção, desenvolvimento, validação e publicação. |

O componente de Approach importa `docs/ENGINEERING_APPROACH.md?raw` e `docs/ENGINEERING_APPROACH.pt-BR.md?raw` e usa `react-markdown`, selecionando pelo idioma ativo. Não duplique essa narrativa em TypeScript ou em outro componente.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra a URL local informada pelo Vite. O caminho base é `/resume/`.

## Validação de conteúdo e build

```bash
npm run content:test
npm run lint
npm run build
npm run preview
```

`npm run content:test` verifica os fatos aprovados nos dois idiomas, limites de divulgação, referências canônicas, metadados estáticos aprovados e a ausência do antigo acompanhamento operacional.

Os assets de produção usam `base: '/resume/'` para a hospedagem do GitHub Pages.

## Validação de tela e impressão

Faça o build e deixe o preview em execução:

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

Em outro terminal:

```bash
npx playwright install chromium   # apenas na primeira execução
npm run screen:test
npm run print:a4
npm run print:letter
npm run print:test
```

`npm run screen:test` valida a tela real (leitura direta, idioma/tema/URL, scroll-spy, busca, drawer mobile sem overflow). `npm run print:test` roda a validação combinada EN+PT × A4+Letter; rode-o por último entre as validações de impressão para que `print-output/report.json` reflita o resultado combinado.

Os PDFs e `report.json` são gravados em `print-output/`, que é ignorado pelo Git.

A paginação do PDF segue o conteúdo, sem limite fixo de páginas. Não corte fatos nem reduza tipografia para forçar páginas. Confira visualmente a legibilidade, as quebras por bloco, o fundo claro e a ausência de overflow, cromo de tela e `Engineering Approach` na impressão.

## Atualização de conteúdo

1. Edite fatos em AMBOS os arquivos: `src/data/resume.en.ts` e `src/data/resume.pt.ts`, mantendo os fatos sincronizados entre idiomas (datas e localização traduzidos só no PT; headline e títulos de cargo em inglês nos dois).
2. Copy nova (texto reescrito ou traduzido) exige aprovação pessoal do Gui antes de fixar validações/UI — gate copy-first. Registre a aprovação em `docs/superpowers/copy-review/`.
3. `printHighlights` e `extendedHighlights` entram na tela e no PDF; não há conteúdo screen-only.
4. Edite a narrativa detalhada somente em `docs/ENGINEERING_APPROACH.md` (EN) e `docs/ENGINEERING_APPROACH.pt-BR.md` (PT).
5. Atualize decisões duráveis em `docs/PROFILE_DECISIONS.md` e mantenha em `RESUME_CLARIFICATIONS.md` apenas dúvidas publicáveis ainda abertas.
6. Execute `npm run content:test`, `npm run lint` e `npm run build`.
7. Após mudanças relevantes, rode `npm run screen:test` e valide A4 e US Letter nos dois idiomas; inspecione os PDFs.

## Publicação

Enviar alterações para `main` executa [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) no GitHub Pages. O workflow também pode ser disparado manualmente na aba Actions.

Em **Settings → Pages**, selecione **GitHub Actions** como fonte.

## Scripts

| Script | Finalidade |
| --- | --- |
| `npm run dev` | Desenvolvimento local |
| `npm run content:test` | Validação estática de conteúdo e documentação |
| `npm run build` | Typecheck e build de produção |
| `npm run preview` | Servir `dist/` |
| `npm run lint` | oxlint |
| `npm run screen:test` | Validar a tela real (Playwright) |
| `npm run print:a4` | Validar o PDF em A4 (EN+PT) |
| `npm run print:letter` | Validar o PDF em US Letter (EN+PT) |
| `npm run print:test` | Validação combinada de impressão (EN+PT × A4+Letter) |
