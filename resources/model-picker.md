# Model and tool picker

Use this instead of asking “What is the best AI?”

## 60-second picker

| Need | Start with | Escalate when |
|---|---|---|
| everyday questions/drafts | free general assistant | sources, files, or higher limits are needed |
| current research | search-enabled assistant with open citations | domain is high stakes or sources disagree |
| code completion | editor assistant free tier | multi-file autonomous work is repeated |
| small app prototype | browser app builder or coding assistant | you need custom backend/security/control |
| difficult debugging | strong reasoning/coding model with repository context | use a human specialist for security/data risk |
| private documents | approved enterprise tool or local model | local quality is insufficient after redaction |
| extraction/classification at scale | small fast model + strict schema | edge-case error rate exceeds threshold |
| images | image model/design tool | use editing/design software for exact typography |
| repeated workflow | deterministic automation + AI only for fuzzy step | action becomes high impact or failure-prone |

## Decision tree

```mermaid
flowchart TD
    A["What is the outcome?"] --> B{"Can exact rules solve it?"}
    B -->|Yes| C["Use normal code/tooling"]
    B -->|No| D{"Sensitive input?"}
    D -->|Yes| E["Approved enterprise or local"]
    D -->|No| F{"Needs actions?"}
    F -->|No| G["Chat or specialist generator"]
    F -->|Yes| H["Agent with narrow permissions"]
    E --> I["Evaluate on real cases"]
    G --> I
    H --> I
```

## Weighted scorecard

Copy and score 1 to 5. Adjust weights.

| Criterion | Weight | Candidate A | Candidate B | Candidate C |
|---|---:|---:|---:|---:|
| quality on my examples | 30 | | | |
| privacy/compliance fit | 20 | | | |
| reliability/availability | 15 | | | |
| cost per completed task | 15 | | | |
| latency | 10 | | | |
| tool/integration fit | 5 | | | |
| portability/export | 5 | | | |
| **weighted total** | **100** | | | |

Any candidate that fails a non-negotiable privacy, security, license, or capability requirement is disqualified regardless of score.

## Model ladder

Route work instead of using one expensive model:

1. deterministic code for exact rules
2. small/fast model for simple fuzzy work
3. capable general model for normal complexity
4. high-effort specialist for difficult cases
5. human escalation for consequence, uncertainty, or policy

## Seven-case bake-off

Use five normal cases, one hard edge case, and one unsafe/adversarial case. Record:

```text
Candidate:
Version/mode:
Date:
Correct cases / 7:
Format compliance / 7:
Median latency:
Estimated cost per successful case:
Manual corrections:
Privacy/availability notes:
Decision:
```

Re-run when the model, prompt, tools, or input pattern changes.
