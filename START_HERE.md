# Currículo — ponto de partida

## Estado público atual

Atualização de conteúdo: 2026-12-31.

- O posicionamento `Software Engineer · Agent-Ready Systems` está registrado no modelo factual.
- A seção `Engineering Approach` consome diretamente seu documento Markdown canônico.
- A documentação pública usa este mapa no lugar do antigo acompanhamento operacional.
- A verificação local de 2026-12-31 passou para conteúdo, lint, build, limite de páginas e PDFs reais em A4 e US Letter, com duas páginas em cada formato.
- O PDF Letter está arquivado em `versions/guilherme-ferreira-resume-2026-12-31.pdf`.
- O release foi revisado independentemente, integrado a `main` e publicado no GitHub Pages. O workflow `53038746854` concluiu com sucesso e o site ao vivo foi verificado em desktop e mobile em 2026-12-31.

**Site público:** https://guilheeeeeeerme.github.io/resume/

## Mapa das fontes canônicas

| Arquivo | Responsabilidade |
| --- | --- |
| `src/data/resume.ts` | Dados factuais renderizados no site e no PDF. |
| `docs/ENGINEERING_APPROACH.md` | Narrativa detalhada importada diretamente pelo componente web. |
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

Para conferir os PDFs, deixe o preview em execução em um terminal:

```bash
npm run preview -- --host 127.0.0.1 --port 4173
```

Em outro terminal, execute os formatos separadamente:

```bash
npm run print:a4
npm run print:letter
```

Os resultados devem preservar fatos e legibilidade em uma ou duas páginas, sem overflow horizontal. `Engineering Approach`, detalhes expandidos e controles interativos ficam fora da impressão.

## Follow-up da toolchain de desenvolvimento

O `npm audit` de 2026-12-31 confirmou o follow-up pré-existente de vulnerabilidades em dependências de desenvolvimento. Avaliar e aplicar upgrades em uma tarefa separada, com nova verificação; este release preparado não altera essas dependências.

## Próxima sessão de design visual

Revisar hierarquia visual, espaçamento, responsividade e quebras de página sem alterar os fatos aprovados ou os limites de divulgação. A sessão não deve remover experiências nem reduzir tipografia para forçar uma página.
