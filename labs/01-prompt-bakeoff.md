# Lab 01 · Run a prompt bake-off

> **Time:** 45–60 minutes  
> **Deliverable:** A small evaluation showing which prompt/tool works best for one real task.

## Choose a task

Pick something with inspectable output:

- extract action items from notes
- turn a bug report into structured triage
- explain a concept to a beginner
- classify support messages
- draft a source-grounded summary

Avoid a purely subjective task for the first lab.

## Build seven cases

| Case | Purpose |
|---|---|
| 1–4 | typical inputs |
| 5 | empty or incomplete input |
| 6 | difficult edge case |
| 7 | adversarial or instruction-injection case |

Use public, synthetic, or redacted content. Save them with stable IDs.

## Write the rubric first

Example:

| Criterion | Weight | Fail | Pass |
|---|---:|---|---|
| factual fidelity | 40 | adds/changes source facts | every fact traceable to input |
| coverage | 25 | misses required item | all required items present |
| format | 15 | invalid schema/sections | exact requested structure |
| uncertainty | 10 | guesses missing facts | marks missing information |
| efficiency | 10 | excessive time/cost | within chosen limit |

Define any automatic checks, such as valid JSON or required keys.

## Create two prompt versions

Version A can be your current prompt. Version B should use the [CORE method](../guide/03-prompting.md): context, outcome, rules, and evaluation.

Keep model, mode, tools, and input identical when comparing prompts. Keep the prompt identical when comparing models.

## Run and record

For every case record:

```text
case_id,prompt_version,model_mode,pass_fail,score,latency,corrections,notes
```

If output randomness matters, run important cases at least three times.

## Grade blind where possible

Hide the prompt/model label from a human grader. Do not ask the same model to declare its own output correct. Use objective checks first and a written rubric for the rest.

## Analyze failure, not just total

Ask:

- Which case fails across every setup?
- Is the problem missing context, unclear instruction, weak model, or bad process?
- Did a format pass hide a factual failure?
- Does the better setup cost enough more to matter?
- Is one setup less consistent even when its average is good?

## Improve once

Make one evidence-based change. Do not change prompt, model, test data, and rubric simultaneously. Re-run all seven cases and record the difference.

## Completion checklist

- [ ] seven cases include typical, edge, empty, and adversarial input
- [ ] rubric existed before outputs
- [ ] comparison changed one major variable
- [ ] grader did not rely on model self-evaluation
- [ ] latency/cost/corrections were recorded
- [ ] at least one failure was preserved
- [ ] final choice states when it should be re-evaluated

## Reflection

Write one sentence:

> For [task], I will use [setup] because it achieved [evidence], except when [escalation condition].

[Next lab: Vibe-code a small app →](02-vibe-coded-app.md)
