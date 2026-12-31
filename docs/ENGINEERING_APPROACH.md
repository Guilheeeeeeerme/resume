# Engineering Approach

Since 2025, I have focused on making applications observable and measurable so people and AI agents can understand and change them safely. I use forward deployment engineering to turn ambiguous problems into measured experiments and verified improvements, building production telemetry, reproducible evals, agent harnesses, and reversible delivery workflows around existing products.

## Instrument before changing

Start with a baseline: production telemetry, error tracking, operational signals, and domain metrics expose actual behavior. Turn that evidence into explicit acceptance criteria before changing code, then compare the result with the baseline.

## Make experimentation cheap and reversible

Use ephemeral preview environments and feature flags to isolate changes and control exposure. Repeat representative simulations and compare variants under equivalent conditions so each experiment has a bounded blast radius and a clear rollback path.

## Build harnesses, not just prompts

Give agents repository context, explicit specs, reusable skills, and connected tools rather than relying on a single prompt. Tests, scoped permissions, and human-in-the-loop guardrails constrain execution; repeatable setup makes the workflow auditable and reusable.

## Verify independently

Use reproducible evals and automated tests to exercise expected behavior and failure modes. A fresh-context reviewer examines the result independently; completion requires evidence, not a plausible narrative.

## Make system knowledge durable and accessible

Capture architectural decisions, operational runbooks, and repository context where future contributors and agents can retrieve them. I use Obsidian to connect ADRs and working context, and Slack as a technical interface through which stakeholders can query context, understand problems, and initiate changes without losing review and delivery controls.

## Workflow references

These workflow references support the methods above; they do not replace architecture, verification, or engineering judgment.

- **Elephant-Goldfish Model (EGM):** structured elaboration with context, followed by independent review in a clean context.
- **Superpowers:** composable workflows for brainstorming, planning, test-driven development, systematic debugging, subagent delegation, and verification.
- **Matt Pocock Skills:** composable skills for domain modeling, ADRs, specs, tickets, TDD, and review.
