# 13 · Prototype to production

> **Outcome:** Know what must change before a demo becomes a product people can rely on.

[← Safety and evaluation](12-safety-privacy-evaluation.md) · [Contents](../NAVIGATION.md) · [Next: Context engineering →](14-context-engineering.md)

## A demo proves possibility

A production system must keep working for different users, bad inputs, provider failures, slow networks, changing models, support requests, and real consequences. The gap is mostly reliability and operations, not visual polish.

## Production readiness map

| Area | Prototype | Production direction |
|---|---|---|
| requirements | happy path | acceptance criteria, non-goals, risk levels |
| data | sample/local | validated schema, migration, backup, retention |
| access | shared or none | authentication, authorization, audit trail |
| AI | one prompt/model | versioning, evals, limits, fallback/rollback |
| failures | refresh and retry | timeouts, bounded retry, idempotency, useful errors |
| cost | ignored | budgets, quotas, per-task measurement, alerts |
| security | hidden URL | threat model, secrets, updates, least privilege |
| operations | creator watches it | monitoring, ownership, runbook, incident response |
| experience | desktop happy path | responsive, accessible, empty/loading/error states |

## Harden in this order

1. Clarify users, data, and consequences.
2. Make the core path correct and testable.
3. Enforce authentication and authorization in code.
4. Protect secrets and sensitive data.
5. Add validation, timeouts, rate limits, and spend limits.
6. Create AI evaluation and rollback paths.
7. Add monitoring and useful errors.
8. Test accessibility, mobile behavior, and performance.
9. Document support, backups, incidents, and ownership.
10. Roll out gradually and observe.

## Model and prompt operations

Pin explicit model versions where possible. Record model, settings, prompt version, retrieval version, tools, latency, tokens/cost, and result status. Do not log sensitive content by default.

Before changing a prompt or model:

1. run offline evaluation
2. compare quality, cost, and latency
3. canary on a small share of eligible traffic
4. review errors and regressions
5. expand gradually
6. retain a fast rollback

## Database changes

- back up and test restore
- use forward/backward compatible staged migrations
- test on production-like volume
- avoid destructive conversion in the same release that changes readers/writers
- record progress and support restart
- rehearse rollback or roll-forward

Ask for experienced review when data loss is possible.

## Observability that helps

Track user outcomes, not just server uptime:

- completion/success rate
- correction or abandonment rate
- error categories and tool failures
- p50/p95 latency
- cost per successful task
- model refusal and fallback rates
- safety/escalation events
- retrieval relevance and unsupported claims

Use run IDs so a report can be traced without logging all private content.

## Cost controls

- per-user and global quotas
- maximum input/output/context size
- step and retry caps
- cheaper model for routine cases
- cache with clear invalidation
- alerts before the hard budget limit
- graceful behavior when a provider or budget is unavailable

## Rollout ladder

1. creator only
2. trusted testers with synthetic data
3. small invited group
4. limited public beta with caps
5. wider release after evidence and support readiness

At each step, define success, stop conditions, and who decides whether to expand.

## Ship checklist

- [ ] real users completed the main path without coaching
- [ ] acceptance and evaluation suites pass
- [ ] authentication/authorization and privacy were reviewed
- [ ] backups and restore were tested
- [ ] timeouts, retries, quotas, and spend limits are active
- [ ] prompt/model/tool versions are traceable
- [ ] monitoring, alerts, and runbook exist
- [ ] accessibility and supported devices were tested
- [ ] legal/rights/terms requirements are understood
- [ ] rollback and kill switch work
- [ ] owner and support path are clear

## Keep improving

Turn real failures into tests. Remove complexity that does not improve user outcomes. Review model/provider changes on a schedule. A small dependable product is more valuable than an impressive demo nobody can trust.

[Next: Give long projects durable context and memory →](14-context-engineering.md)
