# 11 · Everyday AI workflows

> **Outcome:** Use AI to improve research, learning, writing, meetings, decisions, and repetitive knowledge work.

[← AI media](10-ai-media.md) · [Contents](../NAVIGATION.md) · [Next: Safety and evaluation →](12-safety-privacy-evaluation.md)

## Research: source first, synthesis second

1. Define the question, decision, deadline, and acceptable sources.
2. Find primary/recent sources.
3. Save title, publisher, URL, date, and relevant excerpt/notes.
4. Ask AI to organize only the collected evidence.
5. Separate facts, inference, disagreement, and unanswered questions.
6. Open citations and verify the claims they support.

Prompt:

```text
Using only the supplied sources, answer [question] for [decision].
Create sections for verified facts, disagreements, reasonable inferences,
unknowns, and recommended next research. Cite the source beside every factual claim.
Do not fill gaps from memory.
```

## Learning: tutor, not answer vending machine

Use AI to diagnose understanding, generate practice, and give hints.

```text
Teach me [topic] through questions. First ask three diagnostic questions.
Then create a short lesson using one concrete example. Give one practice problem
at a time. Do not reveal the answer until I attempt it. When I am wrong, identify
the exact misconception and give a smaller hint.
```

End by explaining the topic without AI, then check your explanation against a trusted source.

## Writing: preserve ownership

Strong workflow:

1. write the claim/audience yourself
2. gather evidence and examples
3. ask AI for structural options
4. draft or co-draft section by section
5. fact-check
6. revise for your voice
7. ask AI for a focused critique
8. make the final choices yourself

Avoid asking for “a complete article about X” without sources or a point of view. The result is likely smooth and forgettable.

## Meetings: preparation and follow-through

Before:

- convert background into agenda, desired decisions, and pre-read questions
- list known facts versus assumptions

During:

- obtain consent before recording/transcribing
- keep a human-visible decision and action log

After:

- extract decisions, owners, deadlines, open questions, and risks
- send for participant correction
- move actions into the real task system
- follow retention and access policy for transcripts

## Decisions: expose tradeoffs

```text
Decision: [what must be chosen]
Options: [list]
Constraints: [budget, deadline, policy]
Criteria and weights: [list]

Build a decision table. State assumptions, strongest argument against each option,
reversible versus irreversible parts, and what new evidence would change the result.
Do not manufacture precision when evidence is qualitative.
```

AI can organize a decision. It does not own the consequences.

## Spreadsheet/data analysis

- define column meaning and data quality rules first
- remove or mask unnecessary personal data
- ask for a data dictionary and anomaly report
- verify totals with formulas/code
- keep original data unchanged
- request reproducible steps, not only a narrative
- inspect charts for misleading axes and aggregation

Never accept a computed number without being able to trace how it was produced.

## Inbox and support triage

Safe sequence:

1. classify category/urgency with a schema
2. route uncertain or sensitive items to a person
3. draft a reply from approved knowledge
4. verify customer/account facts through deterministic systems
5. require human approval initially and for refunds, legal threats, safety, or account access
6. log corrections to improve the evaluation set

## Weekly AI review

Ask:

- Which repeated task consumed time?
- Was the task stable enough to template or automate?
- Which AI output needed the most correction and why?
- Did a tool handle data it should not have?
- Which saved prompt can be simplified?
- What one workflow should be improved next week?

The goal is not maximum AI use. It is less busywork and better outcomes.

[Next: Protect privacy and evaluate quality →](12-safety-privacy-evaluation.md)
