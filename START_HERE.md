# Currículo — ponto de partida

## Estado público atual

Redesign knowledge base (2026-12-31) — publicado no GitHub Pages e verificado ao vivo.

- Site read-only de leitura direta: documento único bilíngue (EN/PT) renderizado de uma vez, sem conteúdo colapsado; todo o conteúdo aprovado visível sem clique.
- Navegação auxiliar, nunca pedágio: sidebar-índice e TOC com scroll-spy, âncoras estáveis e busca ⌘K/Ctrl+K.
- Temas claro, escuro e do sistema (Notion neutral), com escolha persistida; `?lang=pt` compartilhável e escolha de idioma persistida.
- Export PDF formal e independente (`PrintDocument`, via `window.print()`), idioma segue a UI, sem limite fixo de páginas: EN com 3 páginas e PT com 4 páginas em A4 e US Letter. Todos os fatos aprovados entram (extendedHighlights, intercâmbio de Regina, summaries de projetos, Key Achievements, mostAmazing); `Engineering Approach` fica somente na web.
- A verificação local de 2026-12-31 passou: conteúdo, lint, build, tela real (desktop/mobile × claro/escuro × EN/PT) e PDFs reais em A4 e US Letter nos dois idiomas.
- O PDF Letter EN verificado está arquivado em `versions/guilherme-ferreira-resume-2026-12-31-knowledge-base.pdf`.
- A branch `knowledge-base-redesign` foi revisada por tarefa e em revisão independente da branch inteira (2 defeitos de navegação encontrados e corrigidos com testes), integrada a `main` em fast-forward (`992f2b6`) e publicada. O workflow `53069332586` concluiu com sucesso; o site ao vivo foi verificado em 2026-12-31: título aprovado, bundle idêntico ao build validado, leitura direta completa EN/PT, busca, temas claro/escuro e mobile sem overflow.

**Site público:** https://guilheeeeeeerme.github.io/resume/

## Mapa das fontes canônicas

| Arquivo | Responsabilidade |
| --- | --- |
| `src/data/resume.ts` | Agregador bilíngue `resumes: Record<Lang, Resume>` consumido pelo site e pelo PDF. |
| `src/data/resume.en.ts` | Dados factuais EN renderizados no site e no PDF. |
| `src/data/resume.pt.ts` | Dados factuais PT renderizados no site e no PDF. |
| `docs/ENGINEERING_APPROACH.md` | Narrativa detalhada canônica EN, importada diretamente pelo componente web. |
| `docs/ENGINEERING_APPROACH.pt-BR.md` | Narrativa detalhada canônica PT, importada diretamente pelo componente web. |
| `docs/PROFILE_DECISIONS.md` | Decisões públicas duráveis e limites de divulgação. |
| `START_HERE.md` | Estado atual, mapa das fontes e comandos de verificação. |
| `RESUME_CLARIFICATIONS.md` | Somente dúvidas factuais publicáveis ainda abertas. |
| `OUTSOURCING_PLATFORMS.md` | Referência pública de alto nível, sem acompanhamento operacional. |
| `README.md` | Instruções de manutenção, desenvolvimento e impressão. |

## Verificação

Execute as validações de conteúdo e aplicação:

```bash
npm ci
npm run content:test
npm run lint
npm run build
```

Para conferir a tela e os PDFs, deixe o preview em execução em um terminal:

```bash
npm run preview -- --host 127.0.0.1 --port 4173
```

Em outro terminal:

```bash
npm run screen:test
npm run print:a4
npm run print:letter
npm run print:test
```

Rode `npm run print:test` por último entre as validações de impressão: ele regrava `print-output/report.json` com a validação combinada (EN+PT × A4+Letter).

A paginação do PDF segue o conteúdo, sem limite fixo de páginas (hoje: EN 3, PT 4). Não corte fatos nem reduza tipografia para forçar páginas. `Engineering Approach`, cromo de tela e controles interativos ficam fora da impressão.

## Próximos passos

- DNS de `app.argus.gflab.dev` e `app.concurseria.gflab.dev`: tarefa operacional do Gui, fora deste repositório. Até os registros existirem, os links de demo desses dois projetos não resolvem (o conteúdo usa o padrão aprovado).
- Follow-up da toolchain de desenvolvimento: o `npm audit` de 2026-12-31 confirmou vulnerabilidades pré-existentes em dependências de desenvolvimento. Avaliar e aplicar upgrades em uma tarefa separada, com nova verificação; este release não altera essas dependências.
- Hardening adiado da revisão final (não bloqueante): exclusões de divulgação em PT no content-validate, pin de títulos por entrada, fixtures PT/letter do print-validate, guard de pixels do canvas, consolidação do parsing de pilares, `aria-controls` com listbox vazio, escape de `<` no JsonLd.
