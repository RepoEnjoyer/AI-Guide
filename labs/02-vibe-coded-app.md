# Lab 02 · Vibe-code a small app safely

> **Time:** 2–4 hours  
> **Deliverable:** A local reading-note app with a brief, tests, version history, and handoff.

## Product

A single user can create a reading note with title, source URL, and summary, then search saved notes. It runs locally. Version one has no accounts, sharing, payments, analytics, uploads, or AI API.

The point is not the framework. The point is controlling an AI-assisted build.

## Acceptance criteria

- user creates a note with a required title and summary
- source URL is optional but validated when present
- saved notes survive a restart/reload
- search matches title and summary without case sensitivity
- empty state explains the first action
- validation errors identify the field and recovery
- core path works with keyboard at a narrow viewport
- data stays local and no secret is required
- tests cover validation, persistence, and search

## Stage 1: brief and stack

Copy [`PROJECT_BRIEF.md`](../templates/project/PROJECT_BRIEF.md). Fill it without AI first, then ask the assistant to identify ambiguity. Keep the non-goals.

Choose a stack already supported by your environment. If you are new, a small client-side app using local storage is enough. Do not add a database just to make the architecture look serious.

Initialize version control and copy [`AGENTS.md`](../templates/project/AGENTS.md). Replace every command placeholder.

**Evidence:** committed brief and a successful “hello” build/test command.

## Stage 2: note creation vertical slice

Prompt:

```text
Read the project brief and agent instructions. Implement only this slice:
a user enters title, optional source URL, and summary; valid input appears in the
current list. Do not add persistence or search yet. Use semantic form controls,
connect errors to fields, and add focused tests. Inspect and plan before editing.
Run and report the exact relevant checks.
```

Manually test valid, empty, invalid URL, keyboard submit, and a narrow screen. Review the diff. Commit only when the slice works.

**Evidence:** focused tests, manual checklist, diff, commit.

## Stage 3: persistence

Add save/reload behavior using the least complex local option. Define what happens when stored data is malformed or an older shape is found. Do not silently delete user data.

Test:

- save and reload
- multiple notes
- malformed stored data
- storage unavailable or quota failure
- clear/remove behavior if implemented

**Evidence:** test results and a manual restart/reload.

## Stage 4: search

Implement case-insensitive title/summary search. Define whitespace behavior and the no-results state. Keep search deterministic; it does not need AI.

**Evidence:** tests for title, summary, case, whitespace, and no results.

## Stage 5: skeptical review

Use the [review prompt](../templates/prompts/REVIEW.md) with priorities:

1. data loss and security
2. correctness/acceptance criteria
3. accessibility and error states
4. missing tests
5. maintainability

Confirm each reported issue. Models can invent code findings too.

## Stage 6: handoff

Create `HANDOFF.md` containing:

- what works
- how to run it
- relevant structure
- checks and exact results
- known limitations
- next recommended vertical slice

Start a fresh AI session using only project files. Ask it to explain the current state. If the explanation depends on old chat, improve the repository memory.

## Failure journal

Record at least one:

```text
Symptom:
Evidence:
Initial AI hypothesis:
Check performed:
Actual cause:
Smallest fix:
Regression test:
```

## Do not add in this lab

- generative AI feature
- user accounts
- cloud sync
- social sharing
- recommendation engine
- rich text editor
- new UI component library after the first slice

Resisting features is part of product engineering.

## Completion checklist

- [ ] every stage ended with inspectable evidence
- [ ] commits correspond to working slices
- [ ] repository contains no secret or unrelated generated file
- [ ] acceptance criteria pass
- [ ] keyboard/narrow-screen path was used manually
- [ ] failures became tests
- [ ] fresh session can continue from the handoff

Read the [complete case study](../case-studies/reading-notes-app.md) after attempting the lab, not before.

[Next lab: Design a safe automation →](03-safe-automation.md)
