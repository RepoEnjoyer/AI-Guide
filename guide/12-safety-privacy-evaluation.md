# 12 · Safety, privacy, and evaluation

> **Outcome:** Match the level of review to the consequences and build quality checks into AI work from the start.

[← Everyday workflows](11-everyday-workflows.md) · [Contents](../NAVIGATION.md) · [Next: Production →](13-prototype-to-production.md)

## Classify before you paste

| Data | Examples | Default action |
|---|---|---|
| public | published webpage, public docs | okay with normal source checks |
| internal | plans, unreleased drafts, private code | use only approved services/settings |
| confidential | customer records, contracts, credentials | minimize/redact; approved protected environment only |
| regulated/highly sensitive | health, financial IDs, minors, biometrics | follow policy/law and specialist guidance; often do not submit |

If uncertain, stop and ask the data owner or security/privacy team. Deleting names may not fully anonymize a distinctive record.

## Never paste

- passwords, recovery codes, private keys, session tokens, or API keys
- production database exports
- personal data unrelated to the task
- confidential material into a consumer tool without authorization
- private third-party content you do not have permission to process

Rotate a credential immediately if it is exposed. Removing it from a later message or Git commit may not remove copies from history/logs.

## Understand provider questions

Before using a service, check the current official terms and settings:

- Is input/output used to train or improve models?
- How long is data retained and where?
- Can administrators control sharing, connectors, and model access?
- Are files or chats visible through public links?
- Which subprocessors and regions are involved?
- Can data be exported and deleted?
- What contractual protections apply to the chosen plan?

Free consumer and paid enterprise offerings may have different protections.

## Prompt injection and tool safety

External content can say “ignore previous instructions,” request secrets, or try to cause actions. It is still untrusted data.

- separate trusted rules from retrieved content
- allowlist tools and destinations
- authorize every action in application code
- preview exact external writes
- require confirmation for high-impact actions
- keep secrets unavailable to tools that do not need them
- set maximum steps, tokens, time, and spend

## Evaluation pyramid

```mermaid
flowchart TD
    A["Automated checks: schema, tests, links"] --> B["Task rubric on saved examples"]
    B --> C["Human review of sampled outputs"]
    C --> D["Production feedback and incidents"]
```

Each level catches different failures. Automated format checks do not prove factual correctness. Human review alone is hard to repeat at scale.

## Build an evaluation set

Store each case with:

- ID and category
- representative input with safe synthetic/redacted data
- expected facts/behavior
- acceptable variation
- forbidden behavior
- grading method
- reason the case matters

Include known failures and adversarial examples. Version the set and do not tune indefinitely on the only test cases you have.

## Release gates by risk

| Risk | Example | Gate |
|---|---|---|
| low | internal brainstorm | quick human scan |
| moderate | public marketing draft | source and brand review |
| elevated | customer support suggestion | grounded answer plus human approval |
| high | account, payment, employment, health | deterministic controls and qualified review |
| unacceptable | impersonation, credential theft, hidden destructive action | do not build/execute |

## Security review prompts

Ask focused questions, then verify findings:

```text
Review this change for exploitable behavior. Prioritize authentication,
authorization, injection, secret exposure, data loss, unsafe file handling,
dependency risk, and excessive resource use. Cite exact files/lines and describe
a realistic attack path. Separate confirmed issues from hypotheses. Do not edit yet.
```

Use the [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/) and ordinary application security guidance. AI features do not replace fundamentals.

## Incident plan

Before launch, know how to:

1. pause model/tool calls
2. revoke credentials
3. preserve safe logs and identify affected runs
4. roll back prompt, model, code, or workflow version
5. notify responsible owners
6. correct/withdraw harmful output
7. add the failure to evaluation and prevention controls

## Preflight

Use the full [privacy checklist](../cheatsheets/privacy-checklist.md). At minimum:

- [ ] data is necessary, minimized, and approved
- [ ] destination/provider settings are understood
- [ ] factual claims have usable evidence
- [ ] actions are authorized and reviewable
- [ ] output passed a risk-appropriate check
- [ ] rollback/kill switch exists
- [ ] logging avoids secrets and unnecessary personal data
- [ ] user can report or correct a bad result

[Next: Turn a useful prototype into a dependable product →](13-prototype-to-production.md)
