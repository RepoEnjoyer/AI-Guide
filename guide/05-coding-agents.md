# 05 · Coding agents

> **Outcome:** Delegate real repository work to AI agents with enough context, boundaries, and verification to trust the result.

[← Vibe coding](04-vibe-coding.md) · [Contents](../NAVIGATION.md) · [Next: Automation →](06-workflows-and-automation.md)

## Assistant versus agent

An assistant suggests code. An agent can inspect files, edit them, run commands, read results, and continue through a multi-step task. This makes agents useful for bounded engineering work and risky when the task or permissions are vague.

## The delegation contract

Every agent task should answer:

| Question | Example |
|---|---|
| goal | Add CSV export to the activity table |
| scope | UI component, export utility, and tests only |
| constraints | no new runtime dependency; keep current columns/order |
| evidence | unit tests plus a manually inspected sample CSV |
| boundaries | do not change storage schema or deploy |
| report | changed files, commands, results, and residual risks |

## Give context in layers

1. **Repository instructions:** conventions, commands, architecture, security rules.
2. **Task brief:** current goal, scope, acceptance criteria, non-goals.
3. **Relevant evidence:** files, errors, screenshots, issue discussion.
4. **Dynamic discoveries:** tool output gathered while working.

Use a repository instruction file such as [`AGENTS.md`](../templates/project/AGENTS.md). Keep it factual and maintain it when commands or architecture change.

## Permission ladder

Start narrow and expand only when the task requires it.

| Level | Capability | Suitable use |
|---|---|---|
| 1 | read/search | orientation, explanation, review |
| 2 | edit workspace | implementation with local review |
| 3 | run safe commands/tests | verification and debugging |
| 4 | network/package access | researched dependencies and integration tests |
| 5 | external writes/deployments | only with explicit targets, credentials, and approval |

Never give production credentials to an experiment. Use least-privilege, short-lived credentials and environment separation.

## Good agent tasks

- fix a reproducible bug with an error and failing test
- add one feature with acceptance criteria
- write tests around documented behavior
- migrate a known pattern across files
- update docs to match a specific implementation
- review a diff for security, accessibility, or maintainability

## Poor agent tasks

- “improve the codebase”
- “make it production ready”
- “build everything in this idea”
- investigate a sensitive incident with unrestricted credentials
- perform an irreversible migration without a tested rollback
- publish or message people without explicit approval and exact recipients

## Keep the loop observable

Ask the agent to:

- orient before editing
- state the next small action
- use repository commands instead of inventing new ones
- stop when discoveries invalidate the plan
- show test/build results and acknowledge skipped checks
- preserve user changes and avoid unrelated cleanup

An agent saying “all tests pass” is weaker than the command, exit status, and concise result.

## Parallel agents

Parallel work helps only when tasks are independent. Good separations include research versus implementation, or separate non-overlapping modules. Avoid asking two agents to edit the same files or make competing architectural decisions.

The coordinating agent or person must integrate results, resolve contradictions, and run the full relevant checks.

## Review order

Review high-risk issues before style:

1. data loss, security, and broken authorization
2. correctness and acceptance criteria
3. missing failure handling and tests
4. compatibility, performance, and accessibility
5. readability and optional polish

## Agent-ready repository checklist

- [ ] one command starts the development environment
- [ ] one documented command runs each major check
- [ ] secrets are excluded and examples use placeholders
- [ ] architecture and important directories are explained
- [ ] project decisions are written, not trapped in chat
- [ ] fixtures or test data are safe and reproducible
- [ ] destructive commands require explicit confirmation
- [ ] deployment is separate from routine development

## A complete task prompt

```text
Goal: Add an accessible CSV export for the filtered activity table.

Read first: AGENTS.md, src/activity/README.md, and the existing table tests.

Acceptance criteria:
- Export includes only visible filtered rows.
- Columns and order match the table.
- Values containing commas, quotes, or newlines are valid CSV.
- Button works by keyboard and has an accessible name.
- Existing tests pass and focused tests cover escaping and empty results.

Constraints:
- No new runtime dependency.
- Do not alter storage, filtering behavior, or deployment files.
- Do not commit or publish.

Workflow:
Inspect, propose a short plan, implement the smallest patch, run relevant checks,
then report files changed, commands/results, and remaining risk.
```

[Next: Turn steps into dependable workflows →](06-workflows-and-automation.md)
