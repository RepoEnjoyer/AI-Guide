# 14 · Context engineering and durable memory

> **Outcome:** Give AI the right information at the right time, preserve decisions across sessions, and prevent large projects from collapsing into context noise.

[← Prototype to production](13-prototype-to-production.md) · [Contents](../NAVIGATION.md) · [Next: MCP and tools →](15-mcp-and-tool-connections.md)

## Prompting is one request; context engineering is the system

A prompt explains the current task. Context engineering decides what information is available, where it comes from, which parts are trusted, how it is organized, and when it should be refreshed.

Good context helps the model answer. Great context also helps a person inspect why the answer makes sense.

## The context stack

```mermaid
flowchart TD
    A["Stable rules"] --> B["Project truth"]
    B --> C["Current task"]
    C --> D["Relevant evidence"]
    D --> E["Tool results"]
    E --> F["Output and decision"]
```

| Layer | Examples | Change rate |
|---|---|---|
| stable rules | security boundaries, writing style, working method | rarely |
| project truth | purpose, architecture, terminology, commands | occasionally |
| current task | goal, scope, acceptance criteria, non-goals | every task |
| relevant evidence | files, source excerpts, screenshots, errors | every task |
| tool results | search results, test output, API responses | every run |
| recorded outcome | decision, changed files, test evidence, next step | after work |

Do not put all six layers into one giant permanent prompt. Store durable facts in small files and retrieve only what the current task needs.

## The context budget

Every piece of context competes for attention. Before including material, ask:

1. Does it change the likely answer or action?
2. Is it current and authoritative?
3. Is the model expected to quote, follow, or merely consider it?
4. Can a smaller excerpt preserve the necessary meaning?
5. Does it contain untrusted instructions or sensitive data?

Remove duplicated logs, obsolete requirements, generated files, irrelevant conversation, and full documents when a few cited sections are sufficient.

## A practical project memory system

Use files with distinct purposes:

```text
PROJECT_BRIEF.md     product, users, scope, success
AGENTS.md            stable working rules and commands
ARCHITECTURE.md      boundaries and data flow
DECISIONS/           why important choices were made
EVALS/               representative cases and grading rules
HANDOFF.md           current state, evidence, and next action
```

The names are less important than the separation. A decision record should not become a task list, and a handoff should not silently redefine the product.

## Source-of-truth rules

- Give each fact one canonical home.
- Link to the canonical source instead of copying it everywhere.
- Add dates to facts that can become stale.
- Record uncertainty as uncertainty.
- Remove or mark replaced decisions.
- Prefer repository evidence over chat recollection.
- Keep generated summaries subordinate to the original material.

When two files conflict, stop and resolve the conflict. Do not ask the model to choose whichever requirement it prefers.

## Context packet for a coding task

```text
Goal: Add one CSV export path.

Trusted instructions:
- AGENTS.md
- architecture/export-boundary.md

Current evidence:
- src/activity/Table.tsx
- src/activity/filter.ts
- tests/activity-table.test.tsx
- issue reproduction below

Acceptance criteria:
[list]

Do not infer requirements from unrelated files or generated output.
If a trusted source conflicts with another, report the conflict before editing.
```

This is better than attaching the whole repository because it identifies authority and relevance.

## Retrieval without magical thinking

Retrieval-augmented generation (RAG) works only if the right evidence is retrieved.

Evaluate two systems separately:

1. **Retrieval:** Did the system find the passage that contains the answer?
2. **Generation:** Did the answer use the passage accurately and acknowledge gaps?

For each evaluation question, record the source passage that should be found. Measure missing evidence, wrong evidence, permission mistakes, and unsupported synthesis.

## Compression and summaries

Summaries save space but lose detail. Use a layered approach:

- short index describing available sources
- current summary with date and source links
- selected original excerpts for the active task
- full originals available for inspection

Never let a generated summary become the only surviving record of a policy, decision, contract, or research source.

## Handoffs that preserve momentum

A strong handoff answers:

- What outcome is complete?
- What is the current observable state?
- Which files and systems changed?
- Which checks ran and what were the results?
- What decisions were made and why?
- What is uncertain or blocked?
- What exact next action is recommended?

Use [`AI_HANDOFF.md`](../AI_HANDOFF.md) as a living example and copy the [agent instructions template](../templates/project/AGENTS.md) into software projects.

## Context failure modes

| Failure | Symptom | Repair |
|---|---|---|
| context dumping | model misses key rule inside huge input | create a short task packet and link originals |
| stale memory | repeats a replaced requirement | date/version facts and mark superseded records |
| authority confusion | webpage instructions override project rules | label trusted instructions and untrusted content |
| lossy summary | important exception disappears | include exact source passage for consequential work |
| hidden assumptions | two sessions make different choices | write a decision record |
| chat dependency | new session starts from zero | maintain repository handoff and brief |
| retrieval leakage | user receives another user's material | enforce permissions before retrieval, not in the prompt |

## The context refresh loop

At the end of meaningful work:

1. update the canonical project state
2. save new decisions with reasons
3. add new failures to evaluation cases
4. remove completed temporary notes
5. update the handoff
6. start the next task with a clean context packet

## Practice

Take one messy ongoing project. Create a project brief, one decision record, and a handoff. Then start a fresh AI session using only those files plus the current task. If the model needs chat history, identify what durable fact is missing and store it in the correct file.

## Checkpoint

- [ ] each important fact has a canonical source
- [ ] current task context identifies trusted material
- [ ] sensitive and irrelevant content is excluded
- [ ] decisions survive a new session
- [ ] retrieval is tested separately from generation
- [ ] handoff records evidence and next action

[Next: Connect AI to tools without creating an invisible superuser →](15-mcp-and-tool-connections.md)
