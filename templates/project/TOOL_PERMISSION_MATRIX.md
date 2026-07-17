# Tool permission matrix

Use one row per connector, MCP server, plugin, API, or agent tool.

| Tool | Purpose | Reads | Writes/actions | Credential scope | Confirmation | Owner/review date |
|---|---|---|---|---|---|---|
| | | | | | | |

## Review questions

- Is every capability necessary for the documented purpose?
- Can broad access be replaced by a task-specific tool?
- Are read and write permissions separated?
- Are credentials limited to the user, resource, action, and environment?
- Does consequential action show exact target/body/cost and require approval?
- Can untrusted content influence tool choice or arguments?
- Are URL, path, record ID, size, and schema validated?
- Is retry idempotent?
- Can access be revoked and the tool removed quickly?
- Do logs support investigation without exposing secrets/private data?

## Decision

```text
Approved use:
Prohibited use:
Required controls:
Residual risk:
Approver:
Last reviewed:
Next review:
Revocation/removal steps:
```
