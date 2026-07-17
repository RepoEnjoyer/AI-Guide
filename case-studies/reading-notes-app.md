# Case study · From vague idea to a reliable reading-notes app

This case study shows the decision trail behind [Lab 02](../labs/02-vibe-coded-app.md). It is intentionally about process, not a particular framework.

## The vague request

> Build me a beautiful AI-powered knowledge platform with accounts, recommendations, sharing, summaries, and a dashboard.

Why this is weak:

- no primary user or moment
- six products hidden in one sentence
- “beautiful” has no criteria
- AI is included without a demonstrated need
- accounts and sharing create authorization/privacy work
- no definition of done

## The reduced brief

> A single user saves a reading note with a title, optional source URL, and summary, then searches notes locally. Success means the user can save, reload, and find a note without an account.

Non-goals: accounts, collaboration, cloud sync, generated summaries, recommendations, payments, analytics, and rich text.

The reduced version still solves the central job: remember and retrieve what I read.

## Why AI is absent from version one

The product is built with AI assistance, but the product itself does not need a model yet. Saving, validation, persistence, and search are exact operations. Adding generation early would create cost, privacy, latency, and quality questions before the core behavior is proven.

This is an important vibe-coding lesson: using AI to build something does not mean the product needs an AI feature.

## Vertical slices

| Slice | User evidence | Excluded |
|---|---|---|
| shell | page runs and tests execute | design system, routing |
| create | valid note appears; errors recover | persistence, search |
| persist | note survives reload/restart | cloud sync, accounts |
| search | title/summary can be found | semantic/vector search |
| harden | keyboard, narrow screen, malformed data | sharing, analytics |

Each slice can be manually used and committed independently.

## Example acceptance test

```text
Given no saved notes
When the user enters title “Context Engineering”
And source URL “https://example.org/context”
And summary “Keep project truth in durable files”
And activates Save
Then one note appears with those values
And after reload the note still appears
And searching “DURABLE” returns that note
```

The case is written before implementation. It is observable and independent of internal framework details.

## First AI plan: too broad

An assistant may propose a database, authentication provider, ORM, component library, API server, vector store, and deployment. The correct response is not to admire the architecture. It is to compare the plan with the brief.

Repair:

```text
The plan exceeds version one. Use one local application and the simplest browser/local
persistence already supported by the stack. Remove accounts, server, vector search,
cloud deployment, and new UI libraries. Plan only the create-note slice with tests.
```

## A realistic failure

### Symptom

After corrupted local data, the app crashes on startup and displays a blank page.

### Weak fix

Catch every error and replace storage with an empty list.

Why weak: the app appears recovered by silently discarding a user's notes.

### Better reasoning

1. Parse stored data within a narrow error boundary.
2. Preserve the original raw value until the user chooses recovery.
3. Show an understandable error and export/reset options if practical.
4. Record the event without storing the note contents unnecessarily.
5. Add a regression test with malformed storage.

This turns a happy-path prototype into a respectful product.

## Accessibility decisions

- visible label for every input
- errors associated with their fields
- focus moves only when it helps recovery
- save works from keyboard
- list uses semantic structure
- search results count is communicated without excessive announcements
- narrow viewport keeps Save and errors visible

“Add ARIA” is not the plan. Native semantics and a manual keyboard flow come first.

## Data and privacy decisions

- data stays on the device in version one
- UI explains local storage and how to clear it
- no analytics or third-party request
- source URLs are displayed safely and validated
- no HTML from notes is executed
- export/backup becomes a priority before advanced features

Local storage is not a guarantee against anyone with device access. The description must not overpromise privacy.

## Repository memory

At completion:

```text
PROJECT_BRIEF.md   what and why
AGENTS.md          commands and boundaries
DECISIONS/001-local-first.md
HANDOFF.md         state and next action
tests/             observable behavior
```

A fresh session should recommend export/backup or note editing based on user evidence, not spontaneously add a chatbot.

## What to measure with testers

- time to save first note
- validation/recovery confusion
- whether “local” is understood
- successful search rate
- lost or duplicate note reports
- requested next job

Three observed users can expose more value than a speculative feature backlog.

## Possible version two

Only after evidence:

- edit and delete with confirmation/undo
- export/import backup
- tags if search is insufficient
- optional server sync with real authentication/authorization
- optional source summarization with consent, citation, and evaluation

Each option earns its complexity through a demonstrated user problem.

## Lessons

1. Shrinking scope is a technical skill.
2. AI-generated architecture must answer to the brief.
3. Deterministic features should remain deterministic.
4. Failures and recovery are part of the product.
5. Accessibility criteria are easier before implementation.
6. Repository memory makes the next AI session safer.
7. The best next feature comes from user evidence, not novelty.

[Attempt the lab yourself →](../labs/02-vibe-coded-app.md)
