# Coding task prompt

```text
Goal: [one behavior change]

Read first:
- [repository instruction file]
- [relevant files/docs]

Current behavior:
[observable current state]

Acceptance criteria:
- [testable behavior]
- [edge/error behavior]
- [accessibility/security/performance requirement]

Constraints and non-goals:
- Do not [unrelated change].
- Preserve [compatibility].
- Do not add a dependency unless its necessity is explained and approved.
- Do not expose secrets or private data.
- Do not deploy/publish/commit unless explicitly requested.

Workflow:
1. Inspect and restate the relevant current behavior.
2. Propose the smallest plan and identify risks.
3. Implement a focused patch.
4. Run the relevant format, type, test, build, and user-flow checks.
5. Report changed files, command results, assumptions, and remaining risks.

Stop if repository evidence contradicts the request or a destructive migration is required.
```
