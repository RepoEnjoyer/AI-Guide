# 17 · Rights, ethics, and practical governance

> **Outcome:** Decide when and how AI should be used, document responsibility, respect rights, and prepare for rules that differ by place and use case.

[← Accessibility](16-accessible-and-inclusive-ai.md) · [Contents](../NAVIGATION.md) · [Back to README](../README.md)

> [!WARNING]
> This chapter is practical risk guidance, not legal advice. Laws, contracts, platform rules, and professional obligations vary. Get qualified advice for consequential use.

## Start with the consequence, not the model

Governance is the set of decisions, owners, evidence, and controls around an AI use. A simple private brainstorming tool needs less process than a system affecting employment, education, credit, health, housing, benefits, access, or safety.

## AI use card

Record this before building or buying a meaningful system:

```text
Purpose and intended benefit:
Users and affected people:
Owner and approving authority:
Inputs and data rights:
Outputs and actions:
Human decision points:
Known limitations and excluded uses:
Risk level and evaluation evidence:
Provider/model/tool versions:
Retention, appeal, and incident path:
Last review and next review:
```

If no one owns the use, no one owns its failures.

## Rights checklist

### Input rights

- Do you own, license, or have permission to process the material?
- Does consent cover this purpose and provider?
- Are contractual/confidentiality restrictions respected?
- Is personal data necessary and minimized?
- Are children, employees, customers, or vulnerable people affected?

### Output rights

- Did the output reproduce protected or private material?
- Does it imitate a living creator, real person's voice, or recognizable likeness?
- Are logos, trademarks, characters, music, fonts, and stock assets permitted?
- Does the model/provider plan grant the needed commercial rights?
- Can you show provenance and human edits?

### Decision rights

- Can an affected person understand that AI was used?
- Can they correct data and contest a consequential decision?
- Is a qualified human actually able to override the result?
- Are the criteria fair, relevant, and tested across affected groups?

## Disclosure that helps

Disclose AI involvement when it changes what a reasonable audience needs to judge authenticity, responsibility, or risk.

Useful disclosure names:

- what was generated or assisted
- what a person verified or edited
- whether a real person's likeness/voice was synthesized
- the source/provenance when relevant
- limitations that affect interpretation

“Made with AI” alone may be too vague. Disclosure does not excuse false or harmful content.

## Deepfakes and impersonation

Never create synthetic media to impersonate, fabricate consent/endorsement, bypass identity checks, or mislead someone about a real event. For defensive guidance, see [Deepfakes and AI scam defense](../resources/deepfakes-and-scams.md).

For legitimate synthetic voice/likeness work:

- obtain specific recorded consent
- define purpose, duration, channels, and revocation
- protect source recordings and model artifacts
- disclose synthetic use near the content
- prohibit reuse outside the agreement
- provide a takedown/incident contact

## Bias and uneven performance

Averages hide who experiences failure. Test meaningful groups and situations without treating protected traits as a casual data collection exercise.

- define the harm from false positives and false negatives
- evaluate by relevant subgroups where lawful and ethical
- include accessibility, language, and context differences
- investigate data/proxy variables and process design
- give people a correction and appeal route
- monitor outcomes after launch

Do not use model confidence as a measure of fairness.

## Current regulatory awareness

As one important example, the official [European Commission AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) describes a staged application timeline. It states the Act entered into force on 2024-08-01, with major provisions and exceptions applying on different dates. The Commission also describes transparency obligations for certain AI-generated content applying from 2026-08-02 in its [AI-generated content transparency work](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content).

Do not treat this paragraph as a compliance checklist. Determine which jurisdictions, roles, use categories, and dates apply to your actual system. Recheck official sources because implementation timelines and guidance can change.

## Procurement questions

Before adopting a provider:

- which models/features/subprocessors are included?
- how is input/output used, retained, isolated, exported, and deleted?
- can administrators restrict models, tools, sharing, and regions?
- what security reports, incident terms, and support commitments exist?
- are model changes announced and can versions be pinned?
- what evaluation evidence applies to your languages and tasks?
- what happens to data and workflows if the contract ends?
- can audit records be exported without exposing content unnecessarily?

## Governance proportional to risk

| Use | Example controls |
|---|---|
| low | user review and basic privacy rules |
| moderate/public | sources, disclosure, brand/rights review, output sampling |
| consequential | documented owner, impact/risk review, robust evals, appeal, monitoring |
| prohibited/unacceptable | block the use, remove access, record and monitor attempts |

## Minimum governance file set

```text
AI_USE_CARD.md       purpose, owner, users, limits
DATA_MAP.md          inputs, sources, retention, access
EVAL_REPORT.md       cases, rubric, results, known gaps
MODEL_CHANGELOG.md   provider/model/prompt/tool changes
INCIDENT_RUNBOOK.md  pause, revoke, investigate, notify, correct
```

Small teams can keep these short. Absence is not simplicity; it is undocumented risk.

## Stop conditions

Pause deployment when:

- data rights or authorization are unclear
- model performance is unknown for an affected group
- a consequential output cannot be appealed or corrected
- no owner can pause the system
- monitoring cannot detect the most important failure
- the provider changes behavior without a tested replacement
- disclosure or consent would make the planned use unacceptable to the affected person

## Review checklist

- [ ] purpose and owner are documented
- [ ] affected people and potential harms are identified
- [ ] input, output, and decision rights are understood
- [ ] consent and disclosure are meaningful
- [ ] evaluation covers uneven performance and important failures
- [ ] human review has real authority and time
- [ ] appeal, correction, deletion, and incident paths exist
- [ ] provider/model/tool changes are tracked
- [ ] applicable rules were checked with qualified guidance
- [ ] use can be paused or retired safely

[Practice these ideas in the hands-on labs →](../labs/README.md)
