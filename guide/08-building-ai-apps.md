# 08 · Building AI apps

> **Outcome:** Understand the smallest useful AI application architecture and build around uncertainty instead of hiding it.

[← Local AI](07-local-ai.md) · [Contents](../NAVIGATION.md) · [Next: Benchmarks →](09-benchmarks.md)

## Do you need AI?

Use AI when the input or output is naturally fuzzy: language, images, classification with exceptions, drafting, or semantic search. Use ordinary code when rules are exact and stable.

Ask:

- Can a deterministic rule solve this more reliably?
- What valuable capability does the model add?
- Can a user identify and correct a bad result?
- Is the improvement worth latency, cost, privacy, and maintenance?

## The simplest useful architecture

```mermaid
flowchart TD
    A["User input"] --> B["Validate and minimize"]
    B --> C["Add trusted context"]
    C --> D["Model call"]
    D --> E["Validate output"]
    E --> F["Show result and evidence"]
    E --> G["Log quality, cost, and errors"]
```

Start with one model call and excellent validation. Add agents, retrieval, memory, and multiple models only when a measured failure requires them.

## Core building blocks

### Prompt

Treat prompts as versioned application code. Separate stable rules from user content, delimit untrusted text, test changes, and store the prompt version with each run.

### Structured output

Request a schema when downstream code consumes the answer. Validate types, allowed values, required fields, and business rules. Reject or repair malformed output within a bounded retry count.

### Retrieval (RAG)

Use retrieval when answers must come from your changing documents. The basic flow is ingest, split, index, retrieve, answer with evidence. Evaluate retrieval separately from answer writing. A perfect writer cannot use a passage that was never retrieved.

### Tools

Tools let the model search, calculate, query approved data, or perform actions. Define narrow schemas and validate every argument. Read-only tools are safer defaults. Important writes need authorization and often confirmation.

### Memory

Prefer explicit user-controlled saved facts over invisible infinite chat memory. Show what is remembered, let users correct/delete it, set retention limits, and never store secrets just because they appeared in a conversation.

## A model gateway

Keep model calls behind one small module/service. It should handle:

- provider/model selection
- timeouts, retries, and error normalization
- spend and token limits
- prompt/version metadata
- logging with sensitive fields removed
- fallback rules

This makes providers replaceable and evaluation easier.

## Evaluation before launch

Build a set of 20 to 50 examples from real use:

- common cases
- difficult cases
- empty and malformed input
- adversarial/prompt-injection attempts
- sensitive requests the app must refuse or escalate

For each example, define expected facts, format, forbidden behavior, and reviewer rubric. Run the set whenever the prompt, model, retrieval, or tool changes.

## Quality layers

| Layer | Check |
|---|---|
| input | size, type, required consent, injection boundaries |
| retrieval | relevant source found; permissions honored |
| generation | required facts and format; no unsupported claim |
| action | valid arguments; user authorized; reversible where possible |
| experience | uncertainty visible; correction path clear |
| operations | latency, error rate, spend, drift, abuse |

## Production failure handling

- Set a timeout and show a useful retry path.
- Retry only temporary errors, with jitter/backoff and idempotency.
- Use a fallback only if it still meets quality/privacy requirements.
- Cap tool steps and total tokens.
- Degrade gracefully, such as showing search results when synthesis fails.
- Never silently substitute a weaker model for high-stakes work.

## Security essentials

- keep API keys server-side and out of repositories/browser bundles
- treat user and retrieved content as untrusted
- enforce authorization in code, not in the prompt
- allowlist tools, domains, file types, and action parameters
- scan uploads and restrict size
- minimize logs and redact secrets/personal data
- protect against excessive consumption with quotas and rate limits
- review the [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)

## Cost and latency

Measure per successful task, not per token alone. A cheap model that needs repeated repair can cost more.

Track:

- successful tasks / total attempts
- median and high-percentile latency
- average input/output tokens
- cost per completed task
- human correction rate
- fallback and retry rate

Cache stable results, retrieve only relevant context, stream long responses, use smaller models for routing/extraction, and reserve expensive reasoning for hard cases.

## Minimal release checklist

- [ ] one clear user problem and fallback experience
- [ ] server-side secrets and least-privilege tools
- [ ] input/output validation
- [ ] task-specific evaluation set passes
- [ ] source/evidence display where facts matter
- [ ] timeout, retry, rate, token, and spend limits
- [ ] privacy notice and retention behavior match reality
- [ ] monitoring covers quality, errors, latency, and cost
- [ ] users can report/correct bad output
- [ ] rollback to prior prompt/model is tested

[Next: Read benchmarks without being misled →](09-benchmarks.md)
