# Agent-Ready Resume Positioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the public resume around agent-ready systems, add the approved Toptal chronology and engineering approach, sanitize public documentation, and publish a verified site and PDF.

**Architecture:** Keep the existing React/Vite resume and typed `src/data/resume.ts` factual model. Render the detailed approach directly from canonical Markdown with `react-markdown`, add static content checks for facts and disclosure boundaries, and allow up to two readable print pages.

**Tech Stack:** React 19, TypeScript 6, Vite 8, `react-markdown`, Node.js test runner, Playwright, GitHub Actions, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-31-agent-ready-positioning-design.md`

## Global Constraints

- Public site and PDF copy is English; durable decisions and process documentation are pt-BR.
- Headline is exactly `Software Engineer · Agent-Ready Systems`.
- Public location is exactly `Brazil`.
- Toptal is the employer, with title `Software Engineer · FDE & AI Systems` and dates `Sep 2026 – Present`.
- Do not describe Toptal as `contract`, `freelance`, or `confidential client` work.
- MachineMetrics dates are exactly `Apr 2024 – Aug 2026`.
- Do not identify the recent Toptal client or add other employers.
- Do not modify LinkedIn or any other platform.
- Recent upload, editor, and model-evaluation results remain qualitative; no numeric claims.
- Methods lead skills; plugins appear only in the detailed approach.
- `docs/ENGINEERING_APPROACH.md` is canonical and is consumed directly by the website.
- `Engineering Approach` and extended highlights are screen-only.
- PDFs may contain one or two pages. Do not cut facts or shrink typography to force one page.
- No broad visual redesign; that work belongs to a future session.
- Do not publish private employment context, availability, rates, account/application statuses, or platform next steps.
- Commit this plan with Task 1; when marking later steps complete, include the plan update in that task's commit.

## Review Focus

- **Disclosure leak in content or docs:** public files must not expose private employment/client context; Tasks 1 and 3 add content checks, and Task 5 performs a private-term scan using values supplied only from the vault.
- **Incorrect chronology or relationship:** Toptal and MachineMetrics dates and Toptal employer wording must be exact; Task 1 pins them with assertions.
- **Unsupported claims:** recent results must remain qualitative and Argus must not claim offline evals or verified live provider execution; Task 1 checks the relevant entry text.
- **Markdown drift or print leakage:** the website must render the canonical file while print hides the section; Task 2 checks direct import and Task 5 checks print visibility.
- **Unreadable or invalid print output:** A4 and Letter must each produce one or two pages without horizontal overflow or interactive print chrome; Task 4 tests page-count boundaries and Task 5 validates real PDFs.

---

### Task 1: Factual Resume Content and Validation

**Files:**
- Create: `scripts/content-validate.mjs`
- Modify: `src/data/resume.ts`
- Modify: `package.json`

**Interfaces:**
- Consumes: approved factual values from the spec.
- Produces: `npm run content:test`, which exits nonzero on missing required content or forbidden legacy/public wording.

- [x] **Step 1: Write the failing public-content validation**

Create `scripts/content-validate.mjs` using Node filesystem reads and a small assertion helper. Normalize whitespace for long-copy comparisons so formatting changes do not cause false failures. Add `content:test` to `package.json` as `node scripts/content-validate.mjs`.

The first version must assert that `src/data/resume.ts` contains:

- `Software Engineer · Agent-Ready Systems`
- `Software Engineer · FDE & AI Systems`
- `Sep 2026 – Present`
- `Apr 2024 – Aug 2026`
- `https://promptdesk.gflab.dev`
- `Concurseria`
- `https://app.concurseria.ferredemo.dev`
- the approved summary verbatim from the spec

It must reject:

- the old headline `Software Engineer · AI Systems & Spec-Driven Delivery`
- MachineMetrics dates `Apr 2024 – Present`
- `50%`
- `confidential client` in the Toptal entry
- `offline eval` or `verified live provider` in the Argus project entry

Keep checks scoped to the relevant entry where wording could legitimately occur elsewhere.

- [x] **Step 2: Run the validation and confirm RED**

Run: `npm run content:test`

Expected: FAIL, beginning with the missing new headline and reporting other outdated content.

- [x] **Step 3: Implement the approved resume content**

Update `src/data/resume.ts` with these exact decisions:

- Headline and location/contact location as specified in Global Constraints.
- Summary verbatim from the spec.
- Meta title: `Guilherme Ferreira — Software Engineer · Agent-Ready Systems`.
- Meta description: `Guilherme Ferreira — software engineer building observable, measurable, agent-ready systems through forward deployment engineering, evals, and full-stack architecture.`
- `mostAmazing`: `At Toptal, built observability and experimentation workflows around a production AI product — connecting product telemetry, error tracking, operational metrics, ephemeral previews, and feature flags so browser performance, upload reliability, and model quality could be improved through measured experiments.`

Add Toptal as the first experience with five print highlights:

1. Product-wide observability and baselines before behavior changes.
2. Desktop/mobile upload reliability through instrumentation and repeated Android staging simulations.
3. Heavy-browser-editor measurement and optimization across representative project sizes.
4. Gemini/OpenRouter batch comparisons of model quality and cost.
5. Controlled delivery through ephemeral previews, feature flags, and spec-driven agent workflows.

Use one extended highlight about durable context, reusable agent skills, independent review, and evidence captured with each change. Technologies are `React`, `Node.js`, `TypeScript`, `Supabase`, `Trigger.dev`, `Amazon SQS`, `PostHog`, `Sentry`, `Grafana`, `Datadog`, `Gemini`, and `OpenRouter`.

Change only the MachineMetrics dates; preserve its other approved content.

Set key achievements, in order, to:

1. `Agent-ready product engineering — Toptal`
2. Existing MachineMetrics achievement
3. Existing RZX achievement

The Toptal achievement description must mention telemetry, evals, ephemeral previews, agent workflows, uploads, the browser editor, and multi-model quality without numbers.

Set projects to:

- **PromptDesk:** `Guardrailed AI support`; bounded context, isolated demo sessions, screened outputs, structured logs, health-checked async workers; live URL from Global Constraints.
- **Argus:** `Multimodal triage pipeline`; camera ingestion, VLM processing, and operator-facing MFEs, with no offline-eval or verified-live-provider claim.
- **Concurseria:** id `concurseria`; `Eval-gated AI study content`; Gemini/JEV workflows, asynchronous workers, and an Eval publish gate; repository remains `Guilheeeeeeerme/quizzeira`.

Reorder skills to put these groups first:

1. `Featured`: Observability-Driven Engineering, Evaluation-Driven Development, Agent Harnesses & Skills, Forward Deployment Engineering, Reversible Delivery, Distributed Systems.
2. `Agent Engineering`: Spec-Driven Development, Tool & Context Design, Fresh-Context Review, TDD, Human-in-the-Loop Guardrails.
3. `Knowledge Systems`: ADRs, Domain Modeling, Runbooks, Obsidian, Repository Context.
4. `Experimentation & Operations`: PostHog, Sentry, Grafana, Datadog, Ephemeral Previews, Feature Flags, Slack Integrations.
5. `AI Systems`: Gemini, OpenRouter, Multi-Model Evals, VLM Pipelines, Cost/Quality Analysis, Tenant Isolation.

Preserve the existing secondary language/frontend/backend/data/infra/architecture skills, adding Amazon SQS to Data & Messaging and Supabase/Trigger.dev to Infra. Remove the old Agent Delivery group because Agent Engineering replaces it. Update `skillsKeywords` to include the new methods and confirmed tools while retaining valid technical keywords.

- [x] **Step 4: Run validation and build checks**

Run: `npm run content:test`
Expected: PASS.

Run: `npm run build`
Expected: TypeScript and Vite build PASS.

- [x] **Step 5: Commit**

```bash
git add docs/superpowers/plans/2026-12-31-agent-ready-positioning.md scripts/content-validate.mjs src/data/resume.ts package.json
git commit -m "reposition resume around agent-ready systems"
```

### Task 2: Canonical Engineering Approach Section

**Files:**
- Create: `docs/ENGINEERING_APPROACH.md`
- Create: `src/components/EngineeringApproach.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles/screen.css`
- Modify: `scripts/content-validate.mjs`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Consumes: the updated resume layout from Task 1.
- Produces: a prop-free `EngineeringApproach` React component rendering `docs/ENGINEERING_APPROACH.md?raw` inside `.engineering-approach.screen-only`.

- [x] **Step 1: Extend validation for canonical Markdown and confirm RED**

Add assertions requiring:

- five pillar headings in `docs/ENGINEERING_APPROACH.md`: `Instrument before changing`, `Make experimentation cheap and reversible`, `Build harnesses, not just prompts`, `Verify independently`, and `Make system knowledge durable and accessible`;
- `Elephant-Goldfish Model`, `Superpowers`, `Matt Pocock Skills`, `Obsidian`, and `Slack` in this detailed document, with plugin/framework names absent from `src/data/resume.ts`;
- `../../docs/ENGINEERING_APPROACH.md?raw` and `ReactMarkdown` in `src/components/EngineeringApproach.tsx`;
- `engineering-approach screen-only` or equivalent distinct class usage that guarantees print hiding;
- `<EngineeringApproach />` in `src/App.tsx`.

Run: `npm run content:test`
Expected: FAIL because the canonical document and component do not exist.

- [x] **Step 2: Add the canonical document and dependency**

Run: `npm install react-markdown`

Create `docs/ENGINEERING_APPROACH.md` with:

- a concise introduction based on the approved bio;
- the five required pillars, each with concrete practices from the spec;
- a final `Workflow references` subsection describing EGM, Superpowers, and Matt Pocock Skills without presenting them as core competencies;
- Obsidian for ADRs/context and Slack as a technical interface for stakeholders.

Keep it free of private client/employer context and unapproved metrics.

- [x] **Step 3: Render the canonical document**

Implement `EngineeringApproach()` with a raw Markdown import and `ReactMarkdown`. Use a section with `engineering-approach screen-only`, an accessible label, and heading mapping that preserves the page hierarchy.

Insert `<EngineeringApproach />` after `.resume-columns` and before the footer. Add responsive styles in `screen.css` using existing color, spacing, border, and typography variables. Do not add print typography for this section.

- [x] **Step 4: Verify content and rendering build**

Run: `npm run content:test`
Expected: PASS.

Run: `npm run lint`
Expected: PASS.

Run: `npm run build`
Expected: PASS, including the Markdown raw import.

- [x] **Step 5: Commit**

```bash
git add docs/ENGINEERING_APPROACH.md src/components/EngineeringApproach.tsx src/App.tsx src/styles/screen.css scripts/content-validate.mjs package.json package-lock.json
git commit -m "add canonical engineering approach section"
```

### Task 3: Sanitized Public Source of Truth

**Files:**
- Create: `docs/PROFILE_DECISIONS.md`
- Modify: `START_HERE.md`
- Modify: `RESUME_CLARIFICATIONS.md`
- Modify: `OUTSOURCING_PLATFORMS.md`
- Modify: `README.md`
- Modify: `scripts/content-validate.mjs`

**Interfaces:**
- Consumes: canonical data and approach from Tasks 1–2.
- Produces: a public documentation map with no stale job-search state.

- [x] **Step 1: Add failing documentation checks**

Extend `content-validate.mjs` to require the canonical file map in `README.md` and current-state references in `START_HERE.md`.

Assert that `START_HERE.md` and `OUTSOURCING_PLATFORMS.md` do not contain:

- `Last session: 2026-08-19`
- `Account created?`
- `Human intervention`
- `Jobs applied`
- rate amounts or the word `rate` used as a platform rate field

Run: `npm run content:test`
Expected: FAIL on the old tracking content.

- [x] **Step 2: Write the sanitized documentation**

- `docs/PROFILE_DECISIONS.md`: durable public decisions from the spec, including disclosure boundaries without naming private entities.
- `START_HERE.md`: current public status, canonical file map, verification commands, live URL, and next visual-design session; no availability or platform-application state.
- `RESUME_CLARIFICATIONS.md`: remove resolved/outdated questions and retain only public-safe unresolved facts.
- `OUTSOURCING_PLATFORMS.md`: retain a sanitized high-level public profile reference, removing rates, availability, account/application status, and operational next steps.
- `README.md`: document canonical responsibilities, `npm run content:test`, direct Markdown rendering, and the two-page print limit.

- [x] **Step 3: Verify sanitized docs**

Run: `npm run content:test`
Expected: PASS.

Manually compare the four rewritten documents against Global Constraints. Expected: no private names, rates, availability, account status, or stale platform instructions.

- [x] **Step 4: Commit**

```bash
git add docs/PROFILE_DECISIONS.md START_HERE.md RESUME_CLARIFICATIONS.md OUTSOURCING_PLATFORMS.md README.md scripts/content-validate.mjs
git commit -m "sanitize public resume source of truth"
```

### Task 4: Two-Page Print Validation

**Files:**
- Create: `scripts/print-page-count.mjs`
- Create: `scripts/print-page-count.test.mjs`
- Modify: `scripts/print-validate.mjs`
- Modify: `src/App.tsx`
- Modify: `package.json`

**Interfaces:**
- Produces: `isPrintPageCountAllowed(pageCount: number | null): boolean` in `scripts/print-page-count.mjs`.
- Consumes: the real PDF page count parsed by `scripts/print-validate.mjs`.

- [x] **Step 1: Write failing page-count unit tests**

Create `scripts/print-page-count.test.mjs` using `node:test` and `node:assert/strict`. Import `isPrintPageCountAllowed` and assert:

- `null`, `0`, negative, fractional, and `3` are rejected;
- `1` and `2` are accepted.

Run: `node --test scripts/print-page-count.test.mjs`
Expected: FAIL because the module does not exist.

- [x] **Step 2: Implement the page-count rule**

Create `isPrintPageCountAllowed(pageCount)` returning true only for integer `1` or `2`.

Run: `node --test scripts/print-page-count.test.mjs`
Expected: PASS.

- [x] **Step 3: Wire the rule and update user-facing print copy**

Import the function in `scripts/print-validate.mjs` and replace the one-page `okPages` check. Extend `printChecks` to assert `.engineering-approach` is hidden in print and include that result in `okPrintChrome`.

Update the toolbar hint to say print/PDF supports up to two pages on A4 and US Letter. Change `print:test` in `package.json` to `node scripts/print-validate.mjs` so it actually tests both formats as documented.

- [x] **Step 4: Run focused checks**

Run: `node --test scripts/print-page-count.test.mjs`
Expected: PASS.

Run: `npm run content:test`
Expected: PASS.

Run: `npm run build`
Expected: PASS.

- [x] **Step 5: Commit**

```bash
git add scripts/print-page-count.mjs scripts/print-page-count.test.mjs scripts/print-validate.mjs src/App.tsx package.json
git commit -m "allow two-page resume print validation"
```

### Task 5: Full Verification and PDF Archive

**Files:**
- Create: `versions/guilherme-ferreira-resume-2026-12-31.pdf`
- Modify: `START_HERE.md`
- Modify: `docs/PROFILE_DECISIONS.md`

**Interfaces:**
- Consumes: all previous tasks and the existing print-validation setup.
- Produces: locally verified release artifacts ready for the independent whole-branch review. Deployment is controller-only after that review.

- [x] **Step 1: Run clean local verification**

Run in order:

```bash
npm ci
npm run content:test
npm run lint
npm run build
node --test scripts/print-page-count.test.mjs
```

Expected: every command PASS.

- [x] **Step 2: Validate real A4 and Letter PDFs**

Start `npm run preview -- --host 127.0.0.1 --port 4173` in the background.

Run separately:

```bash
npm run print:a4
npm run print:letter
```

Expected for both: `pageCount` is 1 or 2, `pass=true`, `overflowX=false`, interactive/extended/engineering-approach content hidden in print.

Inspect both PDFs visually. Expected: readable text, sensible page breaks, no clipped content, no empty trailing page, and no Engineering Approach section.

- [x] **Step 3: Archive the PDF and finish public session state**

Copy `print-output/resume-letter.pdf` to `versions/guilherme-ferreira-resume-2026-12-31.pdf`.

Update `START_HERE.md` and `docs/PROFILE_DECISIONS.md` with the 2026-12-31 implementation state, the future visual-design task, and the pre-existing development-toolchain audit follow-up. Describe a prepared release without claiming deployment or live verification that has not happened. Do not include private context.

- [x] **Step 4: Perform the final disclosure and diff review**

Run `npm run content:test` and scan all tracked public files for private terms supplied only from the vault. Do not write those terms into scripts, plans, documentation, shell history files, or committed content.

Run `git diff --check` and inspect the complete diff. Expected: no whitespace errors, no private disclosure, no unapproved metrics, no LinkedIn changes, and no unrelated modifications.

- [x] **Step 5: Commit the release artifacts**

```bash
git add docs/superpowers/plans/2026-12-31-agent-ready-positioning.md versions/guilherme-ferreira-resume-2026-12-31.pdf START_HERE.md docs/PROFILE_DECISIONS.md
git commit -m "prepare agent-ready resume release"
```

- [x] **Step 6: Confirm readiness for the final review**

Run `git status --short`. Expected: no leftover tracked changes; generated `print-output/` remains ignored.

Report the commit, test evidence, and any concerns to the controller. Do not push or deploy; the controller will do that only after the independent whole-branch review and the branch-finishing workflow.

## Controller-Only Deployment After Final Review

- [ ] After the whole-branch review is clean, use the branch-finishing workflow and the user's existing GitHub Pages authorization to publish the branch to `main` with the correct ref mapping.
- [ ] Watch `Deploy to GitHub Pages` to success, then verify the live headline, canonical Engineering Approach, project names/URLs, and absence of private content.
- [ ] After live deployment verification, update `START_HERE.md` and `docs/PROFILE_DECISIONS.md` with the final deployed and verified state.
- [ ] Commit and push those documentation updates to `main`.
- [ ] Verify that the `Deploy to GitHub Pages` workflow triggered by the documentation push reaches success and that the live site remains in the verified state.
