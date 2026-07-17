# Frequently asked questions

[← Main guide](README.md) · [Start here](START_HERE.md) · [Glossary](resources/glossary.md)

## Do I need to understand machine-learning math?

Not for the workflows in this guide. You need to define outcomes, supply relevant context, evaluate results, and understand risk. Math becomes important if you want to research model internals or implement certain algorithms, but it is not the entrance fee for useful AI work.

## What is the best AI model?

There is no permanent general winner. Choose candidates from current [benchmarks](guide/09-benchmarks.md), then compare them on examples from your task. Include quality, privacy, latency, cost, availability, and correction effort.

## Which free tool should I start with?

Use one general assistant and, if you code, one editor assistant. Start with the [free tool directory](resources/free-tools.md). Do not build a critical workflow on a free limit without checking current terms and planning a fallback.

## Is prompt engineering still useful now that models are better?

Yes, but useful prompting is not a collection of secret phrases. Better models still need the correct goal, context, constraints, and definition of done. For longer projects, [context engineering](guide/14-context-engineering.md) and evaluation matter more than making one prompt elaborate.

## Should I ask the model to “think step by step”?

Ask for a plan, assumptions, checks, or a concise justification you can evaluate. Do not depend on hidden reasoning text as evidence. Verify factual conclusions and run tests.

## Why does the AI ignore instructions in a long conversation?

The context may be noisy, contradictory, stale, or too long. Start a clean session with a short source-of-truth packet. Put durable project facts in files and label trusted instructions separately from untrusted material.

## What is the difference between RAG and fine-tuning?

RAG retrieves relevant documents at request time. Use it when answers need current or private knowledge and sources. Fine-tuning changes repeated model behavior through additional training. Use it only after examples/evaluation show prompts and retrieval do not solve a repeated behavior problem.

## What is an agent?

An agent is a model in a loop that can choose tools and take several steps. It is useful for bounded work with clear evidence. It is dangerous when given broad permissions, vague goals, or irreversible actions without review.

## What is MCP?

Model Context Protocol is an open standard for connecting AI applications to data, tools, and workflows. It makes integrations portable, but it does not make them safe. Read [MCP and tool connections](guide/15-mcp-and-tool-connections.md) before installing servers with filesystem, network, account, or shell access.

## Can I trust a connector from a public MCP registry?

Discovery is not a security review. Verify the publisher, repository, exact package/command/version, requested access, update path, and ability to revoke credentials. Prefer narrow, sandboxed, read-only capabilities.

## Is local AI completely private?

Not automatically. A downloaded model can run offline, but the runtime, optional plugins, logs, operating system, backups, and exposed local server still matter. Check model licenses and network settings.

## Is open weights the same as open source?

No. Open weights means model parameters are downloadable under a license. Training code, data, and full source may not be open. Read the exact license before commercial or redistribution use.

## Does valid JSON mean the answer is correct?

No. Structured output proves shape, not truth. Validate schema and business rules, then verify facts or behavior.

## Can an AI grade its own work?

It can provide a useful critique, but self-grading is not independent evidence. Use automated checks, a written rubric, hidden expected results, another reviewer, and real user outcomes.

## How many evaluation cases do I need?

Begin with seven for a personal comparison or 20 to 50 for a small product feature. Include typical, edge, empty, adversarial, and known-failure cases. A small representative set is more useful than a large generic benchmark.

## Why is my vibe-coded app becoming impossible to fix?

The likely causes are large unreviewed changes, no written brief, too many dependencies, no tests, and requirements trapped in chat. Stop adding features. Write the current behavior, reproduce one failure, restore version control discipline, and repair one vertical slice.

## Should a vibe-coded app use a database and login?

Only when the user problem needs them. Accounts create authorization, recovery, privacy, and support duties. A local single-user prototype can prove the core job first.

## When must I get experienced human review?

Authentication, authorization, payments, private/regulated data, file uploads, destructive migrations, cryptography, public autonomous actions, and medical/legal/financial/safety decisions deserve qualified review.

## Can I publish AI-generated articles without fact-checking?

You can physically publish them, but you should not treat generated fluency as evidence. Verify claims with primary sources, check quotations and links, review rights, disclose material AI use when relevant, and take responsibility for the final work.

## Can I use generated images commercially?

It depends on the provider plan, model terms, source/reference rights, trademarks, likeness/voice consent, and jurisdiction. Keep provenance and review the current terms for the exact model and use. This guide is not legal advice.

## How do I protect against AI voice or video scams?

Do not trust familiarity of voice or appearance. Verify through a separate known channel and follow existing approval procedures. Use the [deepfake and scam defense guide](resources/deepfakes-and-scams.md).

## Does AI-generated code require less testing?

No. It often requires more deliberate testing because plausible code can hide incorrect assumptions, nonexistent APIs, insecure patterns, and missing edge cases.

## Will AI replace my job?

Jobs change as tasks change, and effects differ by field and place. The practical response is to map your work into tasks: automate low-risk repetition, use AI to raise quality/speed, strengthen domain judgment, verify outcomes, and learn to redesign workflows. Do not build your career plan from one prediction or benchmark.

## What AI skills are durable?

- defining a valuable problem
- communicating context and constraints
- evaluating evidence and uncertainty
- domain expertise and taste
- workflow design and automation
- data/privacy/security judgment
- accessibility and inclusive design
- debugging and recovery
- documenting decisions so teams can continue

Specific product buttons change. These skills transfer.

## How do I show AI work in a portfolio?

Show the problem, constraints, process, failures, evaluation, decisions, and final outcome. A prompt screenshot is weaker than a case study demonstrating what you verified and improved. Never publish employer/customer material without permission.

## How much should I automate?

Automate the stable, reversible, observable parts first. Keep approval for public messages, money, access, deletion, consequential decisions, or cases where uncertainty cannot be detected reliably.

## When should I stop using AI for a task?

Stop when correction costs exceed the benefit, data cannot be handled safely, errors are hard to detect, the tool undermines learning or accountability, or ordinary code/process does the job more reliably.

## How do I keep this guide current?

Time-sensitive pages have verification dates and primary links. Run the repository quality checks, re-open official sources, update all duplicated claims, and record structural/editorial changes in [`AI_HANDOFF.md`](AI_HANDOFF.md) and [`CHANGELOG.md`](CHANGELOG.md).
