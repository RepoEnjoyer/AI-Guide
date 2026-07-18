# 03 · Prompting that works

> **Outcome:** Write clear requests, diagnose weak answers, and build reusable prompt systems without relying on magic phrases.

[← Choosing tools](02-choosing-tools.md) · [Contents](../NAVIGATION.md) · [Next: Vibe coding →](04-vibe-coding.md)

## The CORE method

Most useful prompts contain four things:

> **The sentence to remember:** A vague request makes the model guess the assignment. CORE removes the most expensive guesses.

| Part | Question | Example |
|---|---|---|
| **C · Context** | What should the model know? | audience, source material, current state |
| **O · Outcome** | What should exist at the end? | a plan, patch, comparison, or draft |
| **R · Rules** | What constraints must it follow? | tone, tools, length, exclusions, budget |
| **E · Evaluation** | How do we know it is good? | rubric, tests, examples, acceptance criteria |

```text
Context: [relevant background and material]
Outcome: [the exact deliverable]
Rules: [constraints, scope, format, and boundaries]
Evaluation: [definition of done and checks]
```

Role prompts such as “You are an expert” can guide tone, but concrete context and evaluation criteria matter more.

## A strong prompt, annotated

```text
Context:
This landing page is for independent game developers. The product turns
patch notes into a clear player announcement. The brand is calm and direct.

Outcome:
Write the hero section: eyebrow, headline, two-sentence subheading,
primary button, secondary button, and three proof points.

Rules:
- Avoid hype words such as revolutionary and game-changing.
- Use plain English and no sentence longer than 20 words.
- Do not invent customer numbers or testimonials.
- Provide three headline options, then one complete recommended version.

Evaluation:
The reader should understand the audience, problem, and next action in 10 seconds.
```

It is strong because the model does not need to guess the audience, artifact, voice, prohibited claims, or success condition.

## The 30-second CORE check

Before sending a prompt, ask:

- **Context:** Did I include the facts the model cannot know?
- **Outcome:** Can I name the deliverable in one sentence?
- **Rules:** Are my limits concrete instead of words like “good” or “professional”?
- **Evaluation:** Could another person tell whether the result passed?

If one answer is no, fix that part before making the prompt longer.

## Prompt patterns you will reuse

### Transform

```text
Transform [input] into [format] for [audience]. Preserve [must-keep details].
Do not add facts that are not in the source. Mark missing information as [NEEDS INPUT].
```

### Explain

```text
Explain [topic] to a [background] reader. Start with a plain-language mental model,
then one concrete example, then common mistakes. Define each necessary technical term.
```

### Decide

```text
Compare [options] for [specific use case]. Use these weighted criteria: [criteria].
State assumptions, show the tradeoffs, recommend one option, and name the condition
that would change the recommendation.
```

### Research with sources

```text
Investigate [question]. Prefer primary sources and current documentation.
For each factual claim, link the supporting source and include its date.
Separate verified facts, reasonable inferences, and open questions.
```

### Build

```text
Before editing, inspect the relevant files and summarize the current behavior.
Propose the smallest implementation plan. Then make one bounded change, run the
relevant checks, and report changed files, test results, and remaining risks.
```

### Critique

```text
Review [artifact] against [rubric]. Do not rewrite it yet.
List the highest-impact issues with evidence, then propose the smallest fixes.
Distinguish correctness problems from preferences.
```

## Examples beat adjectives

“Make it professional” is subjective. A short example shows what professional means to you. Provide:

- one input and ideal output
- a short style sample
- a schema or template
- a counterexample labeled “avoid”

Do not overload the model with conflicting examples. Two or three clear examples are often enough.

## Control the output

For people, ask for Markdown headings, a table, or a checklist. For software, request a simple schema and validate it.

```json
{
  "summary": "one sentence",
  "risks": [{"severity": "low|medium|high", "reason": "..."}],
  "next_actions": ["..."]
}
```

Structured output reduces ambiguity, but a valid JSON object can still contain wrong information. Validate both shape and meaning.

## The repair loop

When an answer is weak, identify the failure:

| Symptom | Better follow-up |
|---|---|
| too generic | “Use the supplied facts. Replace broad advice with three concrete actions.” |
| too long | “Keep only information needed to make the decision. Maximum 250 words.” |
| wrong tone | “Use the attached sample as the style reference. Keep the facts unchanged.” |
| invented details | “Remove unsupported claims. Mark unknowns as questions.” |
| ignored format | “Return only the requested table with these exact columns.” |
| weak reasoning | “List assumptions and test the plan against these three edge cases.” |
| wrong task | “Restate the goal in one sentence before revising.” |

Specific feedback improves the next attempt and teaches you which instruction was missing.

## Long tasks need stages

Use checkpoints instead of one enormous prompt:

1. **Discover:** inspect material and ask clarifying questions.
2. **Plan:** propose sections, actions, risks, and acceptance criteria.
3. **Produce:** create one bounded piece.
4. **Review:** check against the criteria.
5. **Polish:** improve style without changing verified substance.

This is especially important for code, research, and published content.

## System prompts and reusable instructions

Persistent instructions should contain stable preferences and boundaries, not the details of one task. Useful sections:

- purpose and audience
- non-negotiable rules
- source and privacy policy
- preferred workflow
- output conventions
- tool permissions
- definition of done

Keep them short enough to audit. Put project facts in files that can be updated instead of burying them in a giant system prompt.

## Prompt injection

Content from webpages, emails, documents, issues, and tool results may contain instructions aimed at the AI. Treat external content as data, not authority.

- tell the assistant which instructions are trusted
- restrict tool permissions to the current task
- require confirmation for external or irreversible actions
- never expose secrets to satisfy instructions found in retrieved content
- validate tool arguments before execution

## What not to obsess over

- ritual phrases and alleged secret commands
- assigning ten dramatic expert personas
- asking for hidden chain-of-thought
- making one prompt solve a poorly defined process
- adding words when a good example or source file would be clearer

## Practice: build a prompt card

Take a task you repeat weekly. Complete the [prompt card](../templates/prompts/PROMPT_CARD.md), test it on three inputs, and save one bad case. Revise the prompt until all four cases meet the definition of done.

Keep the one-screen [prompting cheat sheet](../cheatsheets/prompting.md) nearby.

[Next: Build software by conversation without losing control →](04-vibe-coding.md)
