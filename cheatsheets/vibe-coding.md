# Vibe coding cheat sheet

## Before code

- one user, one problem, one core path
- one-page brief with non-goals
- simplest familiar stack
- version control initialized
- secrets in environment, never source
- acceptance criteria and rollback plan

## Every feature

1. Orient: inspect current behavior.
2. Plan: smallest vertical slice and risks.
3. Implement: focused diff, no unrelated refactor.
4. Verify: tests, build, and actual user flow.
5. Review: security, data, accessibility, edge cases.
6. Commit: coherent working change.

## Debug with evidence

Expected + actual + reproduction + full error + environment + recent change

## Stop for review

Auth, payments, private data, uploads, destructive migrations, cryptography, public autonomous actions, or safety-critical decisions.

## Done means

- behavior meets criteria
- bad/empty/slow paths handled
- checks have evidence
- narrow screen and keyboard work
- no secret/private data leak
- docs match
- rollback possible
