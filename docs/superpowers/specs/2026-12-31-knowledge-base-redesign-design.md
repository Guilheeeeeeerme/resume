# Resume como knowledge base — redesign visual completo

Data: 2026-12-31
Status: decisões visuais aprovadas pelo Gui via mockups; revisão de builder concluída; aguardando aprovação final do doc

## 1. Intenção e porquê

A interface atual do site (página-currículo em duas colunas, estilo GitHub) foi rejeitada pelo Gui como experiência de leitura. O site deve virar uma **knowledge base read-only** no espírito Notion / Obsidian / Atlas — o formato que gente técnica usa para ler documentação no dia a dia.

O princípio central, dito pelo Gui: **leitura direta e completa de cara**. Todo o conteúdo renderizado de uma vez, fluindo de cima a baixo; navegação (índice, TOC, busca) é auxiliar, nunca pedágio. Nada colapsado, nenhuma página para abrir.

O PDF deixa de ser o layout do site impresso: o botão **Export PDF** gera uma versão formal independente, que cabe em quantas páginas forem necessárias. O site vivo não fica engessado como carta.

O posicionamento e os fatos aprovados no release de 2026-12-31 permanecem: autoridade profissional em torno de `Software Engineer · Agent-Ready Systems`, sem busca explícita por emprego.

## 2. Objetivos

- Nukar o UX/UI atual e reconstruir como documento único de leitura direta, com a pele Notion neutral (claro e escuro).
- Índice lateral com scroll-spy, TOC "On this page", busca ⌘K — todos auxiliares opcionais.
- Site bilíngue: **inglês e português**, tradução completa de todo o conteúdo, incluindo Engineering Approach.
- Botão Export PDF formal, desacoplado do layout vivo, no idioma selecionado na UI.
- Melhorar os textos ("agentic and human oriented") **sem perder nenhuma informação**.
- Migrar URLs de demo de `ferredemo.dev` para `gflab.dev`.
- Corrigir o `index.html` estático (title, meta description, Open Graph ainda no posicionamento antigo).
- Preservar fatos, cronologia, biografia aprovada e limites de divulgação.
- Publicar no GitHub Pages e verificar o site ao vivo (desktop e mobile, ambos os idiomas e temas).

## 3. Não objetivos

- Não alterar LinkedIn ou outras plataformas.
- Não adicionar empregadores, clientes ou informações privadas.
- Não fazer upgrades da toolchain nem rodar `npm audit fix` (follow-up separado existente).
- Não criar roteamento multi-página: o documento é único; âncoras, não rotas.
- Não introduzir backend, CMS ou dependência de serviço externo para busca/i18n.
- Não remover experiências, projetos ou competências para economizar espaço.

## 4. Anti-objetivos

O resultado falha se:

- qualquer conteúdo exigir clique para ser lido (toggles fechados por padrão, páginas separadas, "leia mais");
- a navegação virar o foco da experiência em vez do texto;
- informação se perder entre site e PDF, ou entre EN e PT;
- o PDF voltar a ser o layout do site impresso, ou apertar tipografia para caber em páginas fixas;
- o visual ficar "landing page de dev tool" em vez de documentação calma e legível;
- fatos não aprovados, métricas inventadas ou contexto privado entrarem no conteúdo;
- o site parecer um template genérico de currículo.

## 5. Restrições

- Site e PDF em EN e PT; documentação de decisões em pt-BR.
- Headline exata: `Software Engineer · Agent-Ready Systems`. Localização pública: `Brazil`.
- Toptal como empregadora, `Software Engineer · FDE & AI Systems`, `Sep 2026 – Present`; MachineMetrics `Apr 2024 – Aug 2026`; cronologia não expandida.
- Resultados recentes qualitativos, sem números; Argus sem evals offline nem execução ao vivo verificada; cliente não identificado.
- `docs/ENGINEERING_APPROACH.md` continua canônico e consumido diretamente pelo site (import raw + react-markdown). A versão PT ganha documento canônico próprio (`docs/ENGINEERING_APPROACH.pt-BR.md`), também consumido diretamente — sem copy duplicada em TypeScript.
- Métodos lideram competências; plugins/frameworks de workflow só no documento detalhado.
- Stack preservada: React 19, TypeScript, Vite, GitHub Pages, GitHub Actions. Sem upgrades de dependências existentes.
- Contexto privado (empregador/cliente não públicos, disponibilidade, valores) permanece fora do repo, site e PDF.

## 6. Abordagens consideradas

### 6.1 Estrutura de navegação (mockups no companheiro visual)

- **A — Notion, documento único com outline.** Tudo visível; sidebar-índice + TOC + scroll-spy.
- **B — Obsidian Publish / docs, página por seção.** Cada seção/emprego uma página, breadcrumbs, prev/next. Rejeitada pelo Gui: força navegação, não permite leitura completa de cara.
- **C — Atlas, dashboard-índice como capa.** Cards indexados abrindo páginas. Rejeitada pelo mesmo motivo.
- Iteração v2 de A com **tudo expandido, sem toggles** foi aprovada: "gostei". A navegação existe apenas como índice auxiliar.

### 6.2 Estilo visual

- **A — Notion neutral** (branco quente, grafite, callouts bege, acento mínimo; escuro #191919). **Escolhida pelo Gui.**
- **B — Obsidian com acento roxo.** Não escolhida.
- **C — Navy tech, identidade atual na estrutura nova.** Não escolhida (a identidade atual foi rejeitada).

### 6.3 PDF

- Site impresso como está (modelo atual): descartado — o site vivo não é mais uma carta.
- **PDF formal de uma coluna, gerado do mesmo modelo factual, com stylesheet de impressão própria: aprovado.**

## 7. Decisões aprovadas — site

### 7.1 Estrutura e ordem de leitura

Documento único, nesta ordem:

1. **Overview** — nome, headline, chips de contato (Brazil, telefone, e-mail, LinkedIn, GitHub), summary, callout "Most amazing" e **Key Achievements** (os três destaques aprovados, preservados como bloco compacto dentro do Overview).
2. **Experience** — as 6 experiências completas, expandidas: título, empresa, período, todos os `printHighlights` **e** `extendedHighlights` inline, linha de tecnologias.
3. **Engineering Approach** — renderizada do Markdown canônico (EN ou PT conforme idioma), introdução + 5 pilares + workflow references, tudo inline. Somente no site (fora do PDF).
4. **Projects** — 3 cards (PromptDesk, Argus, Concurseria): nome, tagline, summary, links demo + repo.
5. **Skills** — os 11 grupos na ordem aprovada (Featured primeiro), todos inline.
6. **Education & Languages** — incluindo o intercâmbio de Regina (deixa de ser screen-only).

### 7.2 Navegação auxiliar

- **Sidebar esquerda**: índice completo (seções + sub-itens: cada emprego, cada pilar), scroll-spy marcando a posição de leitura, clique rola suavemente até a âncora. No mobile vira drawer acionado por ☰.
- **TOC direita** ("On this page"): seções de primeiro nível, scroll-spy, oculta em telas estreitas.
- **Busca ⌘K**: modal client-side sobre índice construído do modelo factual (títulos, bullets, skills, projetos); resultados saltam para a âncora. Sem dependência nova.
- **Barra superior fixa**: breadcrumb `Guilherme Ferreira / Résumé`, busca, seletor EN/PT, toggle de tema, botão Export PDF.
- Âncoras por hash (`#experience`, `#toptal`, `#approach`, …); idioma via query (`?lang=pt`) para conviver com âncoras. Scroll suave respeita `prefers-reduced-motion`.

### 7.3 Estilo (tokens aprovados no mockup A)

- Claro: fundo `#ffffff`, texto `#37352f`, secundário `#787774`, bordas `#e9e9e7`/`#ececea`, superfícies suaves `#fbfbfa`/`#f7f6f3` (callouts bege).
- Escuro (Notion): fundo `#191919`, texto `rgba(255,255,255,.86)`, superfícies `#252525`, bordas `#2f2f2f`/`#373737`.
- Acento mínimo: hierarquia por peso e espaço; links discretos com sublinhado fino; Export PDF como botão de tinta (grafite no claro, branco no escuro).
- Tipografia: **Inter** (já carregada), escala refinada — nome ~32px, seções ~20px, corpo 15–16px, entrelinha ~1.6. Sem serifa decorativa.
- Tema: claro/escuro/sistema com persistência (mecanismo atual de `useTheme` preservado).

### 7.4 i18n

- EN e PT completos: todo o conteúdo factual, cromo de UI, busca e Engineering Approach.
- Modelo factual tipado com variantes por idioma; documento canônico PT do Approach em `docs/ENGINEERING_APPROACH.pt-BR.md`.
- Padrão: **EN** (posicionamento público é English-first); escolha explícita persiste em localStorage; `?lang=` na URL é compartilhável.
- Tradução PT: fiel aos fatos, natural em pt-BR. **Decisão do Gui (2026-12-31)**: datas e localização são traduzidas no PT (`Set 2026 – Atual`, `Brasil`); a headline `Software Engineer · Agent-Ready Systems` e os títulos de cargo permanecem em inglês em ambos os idiomas (posicionamento aprovado, não texto corrido). Nomes próprios e URLs não se traduzem.
- Validação bilíngue: as asserções verbatim de fatos aplicam-se por idioma — EN pina `Sep 2026 – Present`, `Apr 2024 – Aug 2026`, `Brazil`; PT pina as equivalentes aprovadas (`Set 2026 – Atual`, `Abr 2024 – Ago 2026`, `Brasil`). Headline e títulos de cargo são pinados em inglês nos dois idiomas.

### 7.5 Copy

- Edição permitida para tornar os textos mais claros, diretos e orientados a humanos e agentes ("agentic and human oriented"), **sem perder informação**: cada fato, número aprovado, capacidade e nuance do conteúdo atual sobrevive na nova redação.
- Fatos, cronologia, nomes, URLs e limites de divulgação são imutáveis.
- **Gate de aprovação (decisão do Gui, 2026-12-31): copy-first.** A reescrita EN, a tradução PT e o `docs/ENGINEERING_APPROACH.pt-BR.md` são produzidos primeiro e apresentados ao Gui para aprovação pessoal **antes** de a UI e as validações fixarem os textos. As asserções verbatim do `content-validate.mjs` só são atualizadas para a copy depois desse aval, mantendo as asserções de fatos por idioma (datas, headline, URLs, nomes, termos proibidos).

## 8. Decisões aprovadas — Export PDF

- **Uma coluna, formal**: sem sidebar, TOC, busca ou callouts coloridos; grafite sobre branco, réguas finas; corpo ~9.5–10pt, legível, sem apertar.
- **Idioma segue a UI**: export em PT gera PDF em PT; em EN, em EN.
- **Sem limite fixo de páginas**: quebras inteligentes por bloco (emprego não corta no meio de bullet; cabeçalho de seção não fica órfão). Esperado ~2 páginas, mas o conteúdo manda.
- **Engineering Approach fica fora do PDF** (decisão anterior preservada).
- **Todos os fatos entram**: extendedHighlights e o intercâmbio de Regina incluídos; nenhum fato é screen-only além do Approach.
- Estrutura: cabeçalho (nome, headline, linha de contato) → summary → destaques (Key Achievements + mostAmazing) → Experience completa → Projects (nome, tagline, **summary condensado**, URLs) → Skills (11 grupos) → Education → Languages → rodapé de versão ("Printed on… latest version…").
- **Summaries dos projetos entram no PDF** (decisão do builder, 2026-12-31): as capacidades descritas neles não aparecem em nenhum outro lugar do PDF; omiti-las violaria a regra "nenhuma informação se perde". Forma condensada, sem perder capacidade.
- **Arquitetura de impressão** (decisão do builder, 2026-12-31): componente formal dedicado, renderizado do mesmo modelo factual, oculto na tela (`print-only`); o `print.css` estiliza esse documento e oculta todo o cromo do site. Uma fonte única de conteúdo, sem risco de drift entre tela e papel. O botão Export PDF mantém o mecanismo atual: `window.print()` → "Salvar como PDF" no diálogo do navegador (sem dependência nova).
- A4 e US Letter; mesmo fluxo Playwright de hoje (`print:a4`, `print:letter`); PDF verificado arquivado em `versions/`.
- `Key Achievements` e `mostAmazing`: entram no PDF como bloco de destaques após o summary (preservando os fatos; a forma exata é decisão do builder).

## 9. Arquitetura e implementação (decisões do builder, registradas)

- Stack atual preservada; componentes reescritos para a nova estrutura; `screen.css`/`print.css` reconstruídos com os novos tokens.
- `index.html`: title, description e OG atualizados para o posicionamento aprovado (os valores de `resume.meta`), em EN; `lang` do documento acompanha o idioma ativo via runtime.
- Dados: `src/data/resume.ts` evolui para modelo bilíngue (ex.: `resume.en.ts` + `resume.pt.ts` compartilhando o tipo, ou estrutura equivalente decidida no plano), mantendo `resume.ts` como ponto de entrada consumido pelos componentes.
- Busca: índice client-side derivado dos dados; scoring simples por substring/palavras; sem dependência nova.
- `content-validate.mjs`: atualizado para copy nova, URLs `gflab.dev`, presença do documento canônico PT, consumo direto dos dois Markdowns, e checks de divulgação existentes.
- `print-page-count.mjs`: regra deixa de ser "1 ou 2" e passa a aceitar qualquer inteiro positivo (testes atualizados); `print-validate.mjs` mantém checks de overflow, cromo oculto e Approach oculto, e valida os dois idiomas.
- `JsonLd` e `skillsKeywords` preservados/atualizados para SEO bilíngue.
- Acessibilidade preservada: skip-link, focus-visible, aria nos controles, reduced-motion.

## 10. Verificação e publicação

Antes de publicar:

- **Gate copy-first**: Gui aprova pessoalmente a copy EN reescrita, a tradução PT e o `ENGINEERING_APPROACH.pt-BR.md` antes de a UI/validações fixarem os textos (§7.5).
- `npm ci`, `npm run content:test`, `npm run lint`, `npm run build`, testes unitários (`node --test`).
- PDFs reais em A4 e Letter, **nos dois idiomas**: sem overflow horizontal, sem cromo interativo, sem Approach, quebras por bloco, todos os fatos presentes.
- Inspeção visual desktop e mobile, claro e escuro, EN e PT: leitura direta completa, scroll-spy, busca, drawer, âncoras.
- Scan de termos privados (valores somente do vault) e revisão do diff completo.
- Revisão independente por tarefa + revisão completa da branch (skillset do Gui).

Publicação:

- Merge em `main` pelo fluxo existente; acompanhar `Deploy to GitHub Pages` até sucesso.
- Verificar o site ao vivo nos dois idiomas e temas; atualizar `START_HERE.md`, `docs/PROFILE_DECISIONS.md` e o vault.
- Arquivar o novo PDF Letter verificado em `versions/`.

## 11. Itens em aberto (operacionais, fora do código)

- **DNS**: `app.argus.gflab.dev` e `app.concurseria.gflab.dev` ainda não resolvem (NXDOMAIN verificado em 2026-12-31); `promptdesk.gflab.dev` responde 200. O conteúdo usará o padrão `app.<projeto>.gflab.dev` conforme indicação do Gui; a criação dos registros DNS é tarefa operacional dele antes/depois do deploy. Se o padrão final mudar, atualizar dados + validações.

## 12. Decisões deixadas ao builder

- Forma exata do bloco Key Achievements no Overview e no PDF.
- Mecânica do índice bilíngue (dois arquivos vs. estrutura única) e nomes de arquivo.
- Detalhes do scoring de busca e do índice.
- Redação da copy EN e da tradução PT (sujeitas ao gate de aprovação do Gui, §7.5).
- Espaçamentos, raios e microdetalhes dentro dos tokens aprovados.
- Estratégia exata de quebra de página por bloco no CSS de impressão.

## 13. Revisão independente do builder (2026-12-31)

Quatro lacunas levantadas, todas resolvidas:

1. **Strings exatas no PT** — decisão do Gui: datas e localização traduzidas (`Set 2026 – Atual`, `Brasil`); headline e títulos de cargo em inglês nos dois idiomas; asserções verbatim por idioma (§7.4).
2. **Arquitetura do PDF** — decisão do builder: componente formal dedicado renderizado do mesmo modelo factual, oculto na tela; Export mantém `window.print()` → Salvar como PDF (§8).
3. **Summaries dos projetos no PDF** — decisão do builder: entram condensados, pela regra "nenhuma informação se perde" (§8).
4. **Aprovação da copy** — decisão do Gui: copy-first com aval pessoal antes de fixar textos e validações (§7.5, §10).