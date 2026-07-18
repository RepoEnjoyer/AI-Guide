# 04 · Vibe coding, responsibly

> **Outcome:** Turn an idea into working software with AI assistance while keeping the project understandable, testable, and recoverable.

[← Prompting](03-prompting.md) · [Contents](../NAVIGATION.md) · [Next: Coding agents →](05-coding-agents.md)

## What vibe coding is

Vibe coding is building software through natural-language direction, examples, and rapid feedback. It lowers the cost of starting. It does not remove the need to define the product, protect data, inspect behavior, and maintain the result.

The safe version is not “accept everything until the demo works.” It is a tight loop of small changes, visible evidence, and saved decisions.

## The small-slice loop

The habit to remember is simple: **one feature, one proof, one safe checkpoint.**

```mermaid
flowchart TD
    A["1. Write a one-page brief"] --> B["2. Plan one small slice"]
    B --> C["3. Implement the slice"]
    C --> D["4. Run and inspect"]
    D --> E["5. Repair until criteria pass"]
    E --> F["6. Commit the working slice"]
    F --> G["7. Choose the next slice"]
```

Then repeat the sequence for the next slice. Each pass should leave the project working and easier to recover.

> [!TIP]
> If you cannot explain what changed, show that it works, and undo it safely, the slice is not finished yet.

## Step 1: shrink the idea

Weak: “Build a complete social platform.”

Better: “A private web page where one user can create, edit, and search short reading notes.”

Define:

- **user:** who has the problem?
- **job:** what are they trying to accomplish?
- **core path:** what is the shortest useful interaction?
- **non-goals:** what is deliberately excluded?
- **success:** what observable behavior proves the first version works?

Copy [`PROJECT_BRIEF.md`](../templates/project/PROJECT_BRIEF.md). If you cannot describe version one on one page, it is probably too large.

## Step 2: choose the least complex stack

For a personal prototype, prefer:

- a familiar language/framework
- one application instead of several services
- a local file or managed database before custom infrastructure
- built-in authentication from a trusted provider if accounts are essential
- boring libraries with active documentation
- a deployment target you can leave or export from

Ask the AI to explain why each dependency is necessary. Fewer moving parts mean fewer hidden failures.

## Step 3: make the plan inspectable

Before edits, ask for:

1. the files/components involved
2. the smallest vertical slice
3. data shape and user flow
4. risks and unknowns
5. tests and acceptance criteria

A vertical slice travels from interface to stored result. “Build the whole backend” is a layer, not a useful slice.

## Step 4: build one slice at a time

A good first slice might be:

> A user opens the page, enters a note, saves it, refreshes, and sees the note still there.

Only after that works should you add editing, search, accounts, sharing, payments, or AI features.

Use a prompt like:

```text
Implement only the save-and-reload slice from the project brief.
Before editing, inspect the repository and list the files you expect to change.
Preserve existing behavior. Add the smallest relevant tests.
Run the app and tests. Report evidence, not just “done.”
Do not add authentication, sharing, analytics, or new UI libraries.
```

## Step 5: test like a user

For each feature, check:

- happy path
- empty input
- bad input
- repeat action or double-click
- refresh/restart
- slow or failed network
- narrow/mobile screen
- keyboard navigation and labels
- error message with a recovery action

Automated tests catch repeatable failures. Manual use catches confusing behavior. You need both.

## Step 6: use version control as a safety net

Commit when a coherent slice works. A helpful commit describes the behavior:

```text
feat: save reading notes across page reloads
```

Before a risky experiment, create a branch. Read the diff before committing. Never allow generated secrets, local environment files, or user data into version control.

## A practical conversation structure

### Orient

```text
Read the project brief, agent instructions, and relevant files.
Explain the current architecture and the exact behavior of [feature].
Do not edit yet. List assumptions and unanswered questions.
```

### Plan

```text
Propose the smallest change that satisfies [acceptance criteria].
Name files, tests, migration impact, and rollback approach.
Avoid unrelated refactors.
```

### Implement

```text
Implement the approved plan. Keep the diff focused.
Run formatting, type checks, tests, and the relevant user flow.
Stop and explain if the repository contradicts the plan.
```

### Review

```text
Review the diff as a skeptical maintainer.
Prioritize correctness, security, data loss, accessibility, and missing tests.
Distinguish blockers from optional polish.
```

## When the AI gets stuck

Do not repeat “fix it.” Provide evidence:

- exact command
- complete error message
- expected behavior
- actual behavior
- screenshot when visual
- relevant input and environment
- what changed immediately before the failure

Ask it to form two or three hypotheses, run the cheapest distinguishing check, and update the hypothesis from the result.

## The danger zone

Pause and get experienced review before shipping:

- authentication, authorization, password handling, or account recovery
- payments, refunds, subscriptions, taxes, or financial calculations
- personal, health, education, or location data
- file uploads and content from strangers
- shell commands built from user input
- database migrations that can delete or reinterpret data
- cryptography or security controls
- medical, legal, financial, or safety-critical decisions

AI can assist in these areas, but a plausible demo is not production assurance.

## Avoid prototype traps

| Trap | Better habit |
|---|---|
| rebuilding the app after every error | diagnose from evidence and make the smallest fix |
| adding packages for simple behavior | use platform/framework features first |
| storing secrets in code | environment variables and a secrets manager |
| “temporary” hard-coded user access | real authorization checks before public access |
| no loading/error/empty states | define all three during feature design |
| giant AI-generated files | split by responsibility before they become unreviewable |
| depending on chat memory | save requirements and decisions in the repository |
| trusting the preview only | run tests and a production-like build |

## Definition of done for a small feature

- [ ] acceptance criteria pass
- [ ] main path and important failure paths were exercised
- [ ] tests/type checks/lint/build pass as applicable
- [ ] no secrets or private data entered the diff or logs
- [ ] UI is usable by keyboard and at a narrow viewport
- [ ] errors explain how to recover
- [ ] documentation reflects changed behavior
- [ ] diff contains no unrelated work
- [ ] rollback is possible through version control or a safe migration

## Your first project

Choose a tiny personal pain point: a file renamer, reading tracker, meeting-note organizer, image compressor, study quiz, or local dashboard. Complete the [project brief](../templates/project/PROJECT_BRIEF.md), then build only its core path.

Use the [vibe coding cheat sheet](../cheatsheets/vibe-coding.md) during the session.

[Next: Delegate to coding agents safely →](05-coding-agents.md)
