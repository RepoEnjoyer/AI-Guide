# 15 · MCP and tool connections

> **Outcome:** Understand how AI connects to files, apps, and services, then choose permissions that keep capability useful and controlled.

[← Context engineering](14-context-engineering.md) · [Contents](../NAVIGATION.md) · [Next: Accessibility →](16-accessible-and-inclusive-ai.md)

**Information checked:** 2026-07-17 against the official [Model Context Protocol documentation](https://modelcontextprotocol.io/docs/getting-started/intro) and [security guidance](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices).

## What MCP is

Model Context Protocol (MCP) is an open standard for connecting AI applications to external systems. An MCP client lives in an AI application. An MCP server exposes selected data, prompts, or tools.

Think of it as a shared connector format, not a safety guarantee. A server can still be overpowered, vulnerable, malicious, or incorrectly configured.

```mermaid
flowchart TD
    A["AI application / client"] --> B["MCP server"]
    B --> C["Approved data"]
    B --> D["Approved tools"]
    B --> E["Approved workflows"]
```

## Three things a connection may expose

| Capability | Meaning | Example |
|---|---|---|
| resources/data | information the AI can read | documentation, selected files, database records |
| tools/actions | functions the AI can request | search, create issue, update calendar |
| prompts/workflows | reusable interaction patterns | guided code review or support triage |

Reading a file and sending an email are not equivalent permissions. Evaluate each exposed operation.

## Tool calling in plain language

1. The application tells the model which tools exist and their input shapes.
2. The model proposes a tool name and arguments.
3. The application validates permissions and arguments.
4. The tool executes.
5. The result returns to the model as untrusted evidence.
6. The model continues or asks for another action.

The model proposes. Application code authorizes. A prompt must not be the only security boundary.

## Permission design

Prefer narrow tools:

| Broad tool | Safer alternative |
|---|---|
| run any shell command | run named read-only checks |
| read the whole drive | read one approved project directory |
| arbitrary database query | parameterized task-specific query |
| send any message | draft a message for approval |
| update any record | update one record type with validated fields |
| fetch any URL | search/fetch allowed domains with network controls |

Split read and write operations. Split draft, preview, and execute. Make high-impact actions visibly different.

## Connection review card

Before installing or authorizing a connector/server, record:

```text
Name and source:
Publisher and repository:
Exact command/package/version:
Data it can read:
Actions it can perform:
Network destinations:
Credentials/scopes requested:
Where logs and results go:
Confirmation behavior:
Update mechanism:
Removal/revocation steps:
Owner and last reviewed date:
```

Do not install a one-line configuration from a random post without inspecting the package, command, publisher, and permissions.

## Local servers are still software

An MCP server started on your computer may run with the same access as your AI client. Official MCP security guidance calls out local server compromise and recommends showing the exact command, requiring consent, warning about dangerous patterns, and using sandboxing/minimal privileges.

- inspect exact startup command and arguments
- pin or record versions
- prefer trusted publishers and source repositories
- avoid `sudo` and broad home-directory access
- restrict filesystem and network access
- keep runtimes/dependencies updated
- remove unused servers and revoke tokens

“Local” means nearby, not harmless.

## High-value attack paths

### Prompt injection through tool results

A webpage or document tells the agent to reveal secrets or call another tool. Treat retrieved text as data. Never let it grant itself permissions.

### Confused deputy

A service with legitimate authority is tricked into using it for the wrong client or user. Bind consent and authorization to the actual user, client, destination, and action.

### Token passthrough

Passing unrelated access tokens through a server can bypass audience and policy checks. Official MCP guidance prohibits accepting tokens not issued for the MCP server.

### SSRF and unsafe URLs

A malicious server can point a client at internal services or cloud metadata. Use tested URL parsing, HTTPS, network allowlists/egress controls, private-address blocking, and redirect validation.

### Session hijacking

Sessions are not identity. Authenticate every request, use secure unpredictable identifiers, expire them, and bind them to the authorized user.

## Confirmation design

Before a consequential action, show:

- exact action and target
- important fields/body
- data leaving the system
- identity/account being used
- whether it is reversible
- estimated cost or audience when relevant

“Allow this tool?” once at installation is not meaningful consent for every future action.

## Build versus install

Install an existing connection when it comes from a trusted source, has narrow capabilities, transparent code/docs, active maintenance, and permissions you understand.

Build a small dedicated connection when the existing option requests broad access, your data boundary is unusual, the action needs strong validation, or the dependency risk exceeds the amount of code you would maintain.

## Tool evaluation cases

Test more than success:

- unauthorized user requests data
- user requests an out-of-scope directory/record
- tool receives missing, oversized, or malformed arguments
- retrieved content contains malicious instructions
- destination redirects to a private/internal address
- action is repeated after a timeout
- credential is revoked mid-run
- confirmation is declined
- audit record can trace the action without exposing secrets

## Safe connection checklist

- [ ] server/package/publisher and exact command are verified
- [ ] read and write permissions are minimized
- [ ] credentials have narrow scopes and can be revoked
- [ ] authorization is enforced outside the prompt
- [ ] untrusted content cannot expand permissions
- [ ] arguments, URLs, output, and size are validated
- [ ] consequential actions show a complete preview
- [ ] retries are idempotent
- [ ] logs are useful but redact secrets/private data
- [ ] updates and removal are understood
- [ ] connection has an owner and review date

[Next: Make AI work usable by more people →](16-accessible-and-inclusive-ai.md)
