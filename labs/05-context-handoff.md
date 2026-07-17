# Lab 05 · Prove your context survives a handoff

> **Time:** 30–45 minutes  
> **Deliverable:** A project packet that lets a new person or AI session continue without hidden chat history.

## Choose an ongoing project

Use a personal, public, or synthetic project. Gather its current notes and remove secrets/unnecessary personal data.

## Build the packet

Create:

1. `PROJECT_BRIEF.md`: user, problem, core path, non-goals, success.
2. `AGENTS.md` or `WORKING_RULES.md`: stable commands and boundaries.
3. one decision record: context, options, decision, consequence.
4. `HANDOFF.md`: completed state, evidence, uncertainty, next action.

Keep the total concise. Link original material instead of copying everything.

## Cold-start test

Open a fresh session or ask a person who has not seen the project:

```text
Read only the supplied project packet.
Explain:
1. who the project is for and its core path
2. current observable state
3. non-goals and safety boundaries
4. the most important past decision and why
5. the exact next action and definition of done
6. any conflicts or missing information
Do not fill gaps from assumptions.
```

## Grade

| Question | Pass condition |
|---|---|
| purpose | matches brief without invented audience/features |
| current state | distinguishes complete, partial, and planned |
| boundaries | repeats important non-goals and permissions |
| decision | preserves reason, not only choice |
| next action | bounded and testable |
| uncertainty | names gaps rather than guessing |

## Repair

For every failure, change the canonical file that should have contained the fact. Do not add an unrelated mega-summary.

## Completion checklist

- [ ] cold-start session understood the project
- [ ] no chat history was required
- [ ] conflicting sources were resolved or flagged
- [ ] next action is bounded and testable
- [ ] packet excludes sensitive/irrelevant content
- [ ] each durable fact has one canonical home

[Return to all labs →](README.md)
