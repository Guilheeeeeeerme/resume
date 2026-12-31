# Guilherme Ferreira — Currículo

Site de currículo em React com visualização web responsiva e impressão/PDF de uma ou duas páginas, publicado no GitHub Pages.

**Site público:** https://guilheeeeeeerme.github.io/resume/

## Recursos

- Tema claro, escuro ou do sistema.
- Detalhes de experiências expansíveis somente na web.
- Seção `Engineering Approach` renderizada diretamente do Markdown canônico.
- Impressão em A4 e US Letter com limite de duas páginas legíveis.
- Modelo factual tipado em `src/data/resume.ts`.

## Mapa das fontes canônicas

| Arquivo | Responsabilidade |
| --- | --- |
| `src/data/resume.ts` | Fatos renderizados no site e no PDF, incluindo `printHighlights` e `extendedHighlights`. |
| `docs/ENGINEERING_APPROACH.md` | Narrativa pública detalhada; fonte única da seção `Engineering Approach`. |
| `docs/PROFILE_DECISIONS.md` | Decisões duráveis de posicionamento e limites de divulgação. |
| `START_HERE.md` | Estado público atual, mapa das fontes e comandos de verificação. |
| `RESUME_CLARIFICATIONS.md` | Somente dúvidas factuais publicáveis ainda abertas. |
| `OUTSOURCING_PLATFORMS.md` | Referência pública de alto nível para as fontes atuais. |
| `README.md` | Instruções de manutenção, desenvolvimento, validação e publicação. |

O componente `EngineeringApproach` importa `docs/ENGINEERING_APPROACH.md?raw` e usa `react-markdown`. Não duplique essa narrativa em TypeScript ou em outro componente.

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

`npm run content:test` verifica fatos aprovados, limites de divulgação, referências canônicas e a ausência do antigo acompanhamento operacional.

Os assets de produção usam `base: '/resume/'` para a hospedagem do GitHub Pages.

## Validação de impressão

Faça o build e deixe o preview em execução:

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

Em outro terminal:

```bash
npx playwright install chromium   # apenas na primeira execução
npm run print:a4
npm run print:letter
```

Os PDFs e `report.json` são gravados em `print-output/`, que é ignorado pelo Git.

A4 e US Letter podem ter uma ou duas páginas. Não corte fatos nem reduza tipografia para forçar uma página. Confira visualmente a legibilidade, as quebras, o fundo claro e a ausência de overflow, barra de ferramentas, detalhes expandidos e `Engineering Approach`.

## Atualização de conteúdo

1. Edite fatos do site e do PDF em `src/data/resume.ts`.
2. Use `printHighlights` para os destaques de impressão e `extendedHighlights` para profundidade somente na web.
3. Edite a narrativa detalhada somente em `docs/ENGINEERING_APPROACH.md`.
4. Atualize decisões duráveis em `docs/PROFILE_DECISIONS.md` e mantenha em `RESUME_CLARIFICATIONS.md` apenas dúvidas publicáveis ainda abertas.
5. Execute `npm run content:test`, `npm run lint` e `npm run build`.
6. Após mudanças relevantes, valide A4 e Letter separadamente e inspecione os PDFs.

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
| `npm run print:a4` | Validar o PDF em A4 |
| `npm run print:letter` | Validar o PDF em US Letter |
