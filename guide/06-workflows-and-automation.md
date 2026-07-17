# 06 · Workflows and automation

> **Outcome:** Design AI automations that are useful, observable, affordable, and safe to leave running.

[← Coding agents](05-coding-agents.md) · [Contents](../NAVIGATION.md) · [Next: Local AI →](07-local-ai.md)

## Automate a stable process, not a wish

Before adding AI, run the process manually. If people cannot agree on the input, output, and approval rule, automation will make the ambiguity faster.

A dependable workflow has six parts:

```mermaid
flowchart TD
    A["Trigger"] --> B["Collect and validate"]
    B --> C["Transform with rules/AI"]
    C --> D["Check output"]
    D --> E{"Approval needed?"}
    E -->|Yes| F["Human review"]
    E -->|No| G["Deliver and log"]
    F --> G
```

## What AI should and should not do

Use deterministic code for exact operations: dates, arithmetic, IDs, permissions, file paths, and schema validation. Use AI for fuzzy operations: classification, summarization, extracting varied language, drafting, and ranking options.

Put hard rules around soft judgment.

## Workflow design canvas

| Part | Questions |
|---|---|
| trigger | schedule, new file, form, email, webhook, or manual button? |
| input | source, required fields, maximum size, sensitive data? |
| transformation | fixed rules, AI prompt, retrieval, or several steps? |
| validation | schema, source coverage, duplicate check, confidence, tests? |
| approval | who reviews what, and when can it proceed automatically? |
| output | where does it go, in what format, and can it be reversed? |
| failure | retry, quarantine, notify, or stop? |
| observability | what IDs, timestamps, cost, model, and result are logged? |

## Start in shadow mode

For a new workflow:

1. Run it without taking the final action.
2. Compare suggestions with what a person actually chose.
3. Collect false positives, false negatives, and confusing cases.
4. Improve prompts/rules and define an escalation threshold.
5. Automate only low-risk, high-confidence cases.
6. Keep periodic sampling after launch.

## Human approval patterns

| Pattern | Use when |
|---|---|
| approve every output | early stage or public/sensitive action |
| approve exceptions | quality is stable and exceptions are detectable |
| sample review | high volume and low consequence |
| no approval | deterministic, reversible, well-tested low-risk work |

Sending messages, publishing content, spending money, deleting data, changing access, and updating production deserve an explicit review gate.

## Reliability essentials

- **Idempotency:** retrying should not create duplicate posts, charges, or records.
- **Timeouts:** every external request must stop waiting eventually.
- **Bounded retries:** retry temporary failures with backoff, then quarantine.
- **Structured output:** validate required fields before the next step.
- **Versioning:** log the prompt, model, workflow, and schema version.
- **Dead-letter queue:** keep failed items for inspection instead of losing them.
- **Kill switch:** provide a fast way to pause the workflow.
- **Budget limit:** cap runs, tokens, and external spend.

## Cost math

Estimate before launch:

```text
monthly cost ≈ items per month × AI calls per item × average cost per call
             + platform fees + storage + human review time
```

Use a cheap model for triage, cache repeated results, trim irrelevant context, batch where appropriate, and escalate difficult cases.

## Example: weekly research digest

1. Scheduled trigger creates a run ID.
2. Approved feeds and pages are fetched.
3. Code removes duplicates and rejects old items.
4. AI extracts claim, relevance, evidence URL, and date into a schema.
5. Code rejects entries without an allowed source or valid link.
6. AI drafts a concise digest using only accepted entries.
7. A person approves the first several runs and any low-confidence item.
8. The system saves sources, prompt version, model, cost, and final output.
9. Delivery uses a unique run key so a retry cannot send twice.

See the [workflow cookbook](../resources/workflow-cookbook.md) for more recipes.

## Preflight checklist

- [ ] the manual process is understood
- [ ] inputs are validated and data is minimized
- [ ] exact operations stay deterministic
- [ ] output has a schema and quality checks
- [ ] external content cannot override trusted instructions
- [ ] risky actions require approval
- [ ] retries are idempotent and bounded
- [ ] failures are visible and recoverable
- [ ] secrets use a secure store and least privilege
- [ ] there is a cost cap, run cap, and kill switch
- [ ] owners know how to pause and repair the workflow

[Next: Run models on your own computer →](07-local-ai.md)
