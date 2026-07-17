# Lab 03 · Design a safe automation

> **Time:** 60–90 minutes  
> **Deliverable:** A review-first weekly digest workflow with validation, failure handling, and a kill switch.

## Scenario

Every Friday, collect items from three approved public feeds, select relevant items, and draft a five-item Markdown digest. The lab saves a draft locally. It does not publish or message anyone.

## Define before building

```text
Audience:
Topic and relevance definition:
Approved sources:
Maximum item age:
Required metadata:
Duplicate rule:
Unsupported claims rule:
Review owner:
Run/cost limits:
```

## Workflow

1. Create a run ID and timestamp.
2. Fetch only approved sources.
3. Validate status, content type, size, and publication date.
4. Normalize title, URL, publisher, date, and excerpt.
5. Remove duplicates deterministically.
6. Ask AI to classify relevance into a strict schema.
7. Reject missing evidence/invalid output.
8. Ask AI to draft from accepted items only.
9. Save draft, evidence ledger, and run metadata.
10. Require human review before any later delivery.

## Schema

```json
{
  "item_id": "stable-id",
  "relevant": true,
  "reason": "one sentence",
  "supported_claims": ["claim copied or closely paraphrased from source"],
  "source_url": "https://approved.example/item"
}
```

Validation code must enforce types, allowed domains, non-empty source URL, maximum length, and item ID membership. A model cannot introduce a source that was not collected.

## Failure table

| Failure | Behavior |
|---|---|
| feed unavailable | bounded retry, then record source failure |
| duplicate URL/content | keep canonical item once |
| malformed model output | one repair attempt, then quarantine |
| no supported items | produce an honest empty digest |
| timeout after saving | idempotent run ID prevents duplicate draft |
| cost/run cap reached | stop and preserve partial evidence |
| prompt injection in article | treat as source text, never tool authority |

## Shadow evaluation

Collect 20 items. Label relevance yourself before seeing AI labels. Compare false positives and false negatives. Choose a threshold and route uncertainty to review.

## Kill switch

Choose a visible configuration flag or disabled schedule. Document:

- who can pause it
- how to verify no run continues
- how to revoke credentials
- where partial/failed runs live
- how to resume safely

## Completion checklist

- [ ] source allowlist and validation are deterministic
- [ ] model output has a validated schema
- [ ] external content cannot change workflow instructions
- [ ] retries are bounded and idempotent
- [ ] empty/partial failure is honest
- [ ] cost/run caps exist
- [ ] draft includes source ledger
- [ ] no external delivery occurs
- [ ] kill switch and owner are documented

[Next lab: Create a source-grounded brief →](04-source-grounded-research.md)
