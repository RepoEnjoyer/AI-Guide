# Model selection cheat sheet

Choose the smallest, fastest model that reliably completes the job. Upgrade only when the result—not the marketing—shows you need more.

## Pick in 30 seconds

| If you need... | Start with... | Check before you commit |
|---|---|---|
| quick summaries, rewrites, or classification | a fast general model | Did it preserve the important details? |
| difficult reasoning, planning, or analysis | a stronger reasoning model | Can it explain assumptions and survive a counterexample? |
| coding or repository work | a coding-focused model or agent | Do the tests pass, and is the diff understandable? |
| images, audio, or video | a model built for that medium | Do you have permission to use the inputs and output? |
| private or offline work | an approved local model | Is the hardware sufficient, and does data stay local? |
| high-volume automation | a small model with structured output | What happens when it is uncertain or wrong? |

## The PACT check

Before choosing, compare four things:

- **Privacy:** What data will leave your device or organization?
- **Accuracy:** How costly is a plausible mistake?
- **Cost:** What will one task and one month of tasks cost?
- **Time:** Is speed more valuable than a slightly better answer?

## A simple test

1. Collect 5–10 real examples of the task.
2. Define what a good answer must include.
3. Run the same examples through two or three suitable models.
4. Score correctness, completeness, speed, and cost.
5. Keep the cheapest option that clears your quality bar.

> [!TIP]
> Model names and leaderboards change. A small test using your real work is more useful than a generic ranking.

## Red flags

Switch models—or redesign the task—when you see:

- invented facts, sources, or test results
- confident answers where uncertainty is appropriate
- inconsistent structured output
- hidden costs from retries or long context
- sensitive data sent to an unapproved service
- a model that needs extensive prompting just to meet the minimum bar

## Final reminder

A model is one part of a system. Clear instructions, useful context, tools, validation, and human review often matter more than moving one place up a leaderboard.

For the full explanation, read [Choosing tools and models](../guide/02-choosing-tools.md) and the detailed [model picker](../resources/model-picker.md).
