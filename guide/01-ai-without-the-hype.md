# 01 · AI without the hype

> **Outcome:** Understand what generative AI does, where it fails, and how to use it without pretending it is magic.

[← Start here](../START_HERE.md) · [Contents](../NAVIGATION.md) · [Next: Choosing tools →](02-choosing-tools.md)

## The short version

Modern generative AI predicts useful outputs from patterns learned across large collections of examples. A language model produces text one small piece at a time. Image, audio, and video models follow related pattern-generation ideas for their own media.

The result can feel intelligent because the model can explain, transform, compare, plan, and write. It can also sound confident while being wrong. Fluency is not proof.

## Five ideas worth knowing

### 1. A model is not a database

A model compresses patterns. It does not store a perfectly searchable copy of its training material. Ask it to recall an exact fact and it may reconstruct something plausible rather than retrieve the truth.

For current or precise facts, give it trusted documents, enable a search/retrieval tool, and ask for citations you can open.

### 2. The context window is working memory

The context window contains your messages, attached content, tool results, and the model's recent output. More context is not always better. Relevant, organized context usually beats a huge unfiltered dump.

### 3. “Reasoning” is useful but not infallible

Some models spend more computation before answering. This can improve planning, code, and difficult analysis, but it does not make the answer automatically true. Ask for evidence and verify the result, not the confidence of the explanation.

### 4. Tools change what a model can do

A plain model generates an answer. A tool-enabled assistant may search the web, run code, inspect files, call an API, or edit a repository. The model chooses actions, while the tool performs them. Permissions and review matter because actions can change real systems.

### 5. AI works best inside a feedback loop

Strong use looks like this:

```mermaid
flowchart TD
    A["1. Define the outcome"] --> B["2. Generate a draft"]
    B --> C["3. Check the evidence"]
    C --> D["4. Revise or test"]
    D --> E["5. Approve or repeat"]
```

## What AI is good at

- transforming material you provide: summarize, classify, reformat, translate
- generating options: names, outlines, approaches, edge cases
- explaining at different levels and creating practice material
- drafting common code, tests, documentation, and small prototypes
- finding patterns across a manageable set of documents
- acting as a patient collaborator when you keep the task bounded

## What deserves caution

- exact facts without sources
- events, prices, laws, or product features that may have changed
- obscure details with little representation in training data
- long autonomous tasks with unclear success criteria
- security-critical code or irreversible actions
- decisions where a wrong answer can harm health, finances, rights, or safety
- fake quotes, fake citations, and real-looking but nonexistent packages

## Common failure modes

| Failure | What it looks like | Repair |
|---|---|---|
| hallucination | invented facts, sources, APIs, or files | require links, inspect sources, run the code |
| ambiguity | a polished answer to the wrong problem | restate the goal and definition of done |
| context loss | contradicts an earlier requirement | keep a short source-of-truth file |
| sycophancy | agrees with a flawed assumption | ask it to challenge the plan and name risks |
| overreach | changes more than requested | narrow scope and require a plan/diff first |
| brittle automation | works for the happy path only | add examples, edge cases, retries, and a review gate |
| benchmark chasing | “best” model disappoints on your work | create a small task-specific evaluation set |

## Useful categories, in plain language

| Term | Simple meaning | Example use |
|---|---|---|
| chat model | generates and transforms language | plan a project |
| multimodal model | understands more than one medium | inspect a screenshot and explain an error |
| embedding | a numeric representation used to find similar meaning | search notes by concept |
| retrieval (RAG) | fetch relevant material before answering | answer from a policy library |
| agent | a model in a loop that can choose and use tools | fix a bounded bug and run tests |
| fine-tuning | further train a model for a repeated behavior | enforce a specialized output style at scale |
| local model | runs on your own machine | private offline document work |

You do not need to implement these concepts to use AI well. The [glossary](../resources/glossary.md) goes deeper without requiring math.

## A reliable mental model

Think of AI as a fast, widely read collaborator with uneven memory, no direct responsibility for the outcome, and a tendency to fill gaps. Give it a clear brief, the right materials, and examples. Inspect important work before it leaves your hands.

## Practice

Choose one answer from an AI assistant and label every sentence as one of:

- directly supported by something you provided
- general advice that can be judged by usefulness
- a factual claim that needs verification
- an assumption that should be made explicit

This simple exercise builds the most valuable AI skill: knowing what kind of trust an output deserves.

## Checkpoint

You are ready to continue when you can explain why:

- a confident answer can still be wrong
- relevant context matters more than sheer context volume
- tools increase both capability and risk
- model rankings do not replace your own test cases

[Next: Choose tools by job, not hype →](02-choosing-tools.md)
