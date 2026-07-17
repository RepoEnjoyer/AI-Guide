# Start here

Welcome. You do not need to learn every AI product. You need one useful problem, one capable tool, and a way to tell whether the result is good.

## Your first 30 minutes

### 1. Pick one real task

Good first tasks have a clear input and an output you can inspect:

- turn rough notes into a structured plan
- explain an unfamiliar code file
- draft three versions of a message
- summarize a document and list unanswered questions
- build a one-page personal tool from a written specification

Avoid starting with “build my whole company” or “automate everything.” Large goals hide assumptions and make weak output hard to diagnose.

### 2. Use the four-part prompt

```text
Goal: What outcome do I need?
Context: What does the AI need to know?
Constraints: What rules, limits, or preferences matter?
Done when: How will I judge the result?
```

Example:

```text
Goal: Turn the notes below into a seven-day study plan.
Context: I am new to the topic and have 30 minutes per day.
Constraints: Use free resources, define jargon, and include one practice task per day.
Done when: Every day has a goal, resource, exercise, and five-minute review.

Notes:
[paste notes]
```

### 3. Inspect, repair, and save

Do not restart immediately when the first answer is weak. Say what is wrong in concrete terms:

```text
The structure is useful, but days 4 through 7 are too advanced.
Revise them for a beginner. Keep the same table format and add one worked example.
```

Save successful prompts, decisions, and examples. Reusable context is a better productivity system than relying on chat history.

## Pick a learning path

### The everyday user, about 90 minutes

1. [AI without the hype](guide/01-ai-without-the-hype.md)
2. [Prompting](guide/03-prompting.md)
3. [Everyday workflows](guide/11-everyday-workflows.md)
4. [Safety and privacy](guide/12-safety-privacy-evaluation.md)

### The vibe coder, about 3 hours plus a project

1. [Choosing tools](guide/02-choosing-tools.md)
2. [Prompting](guide/03-prompting.md)
3. [Vibe coding](guide/04-vibe-coding.md)
4. [Coding agents](guide/05-coding-agents.md)
5. [Prototype to production](guide/13-prototype-to-production.md)
6. Copy the [project brief](templates/project/PROJECT_BRIEF.md) and build one small tool.

### The automator, about 2 hours

1. [Workflows and automation](guide/06-workflows-and-automation.md)
2. [Building AI apps](guide/08-building-ai-apps.md)
3. [Workflow cookbook](resources/workflow-cookbook.md)
4. [Safety and evaluation](guide/12-safety-privacy-evaluation.md)

### The private/local user, about 90 minutes

1. [Choosing tools](guide/02-choosing-tools.md)
2. [Local AI](guide/07-local-ai.md)
3. [Free tools](resources/free-tools.md#local-ai)
4. [Privacy checklist](cheatsheets/privacy-checklist.md)

### The connected-agent builder, about 2 hours

1. [Coding agents](guide/05-coding-agents.md)
2. [Context engineering](guide/14-context-engineering.md)
3. [MCP and tool connections](guide/15-mcp-and-tool-connections.md)
4. Copy the [tool permission matrix](templates/project/TOOL_PERMISSION_MATRIX.md).

### The full 30-day path

Follow the [30-day learning plan](resources/30-day-learning-plan.md) to finish one tested workflow and one small project. It mixes reading with labs, evaluation, accessibility, privacy, and a cold-start handoff.

## The confidence ladder

Use more checking as the consequences rise.

| Level | Example | Minimum check |
|---|---|---|
| Low stakes | brainstorm names | read and choose |
| Reversible | draft a private prototype | inspect output and test the main path |
| Public | publish an article or deploy a site | source claims, proofread, test links and accessibility |
| Sensitive | handle personal or company data | approved tools, data minimization, access control, logs |
| High stakes | medical, legal, financial, or safety decisions | qualified human review and authoritative sources |

## A sensible first stack

You can begin without paying:

- one general chat assistant with a free plan
- GitHub Copilot Free, Cursor Hobby, or another free coding assistant
- GitHub for version history
- an optional local model through Ollama or LM Studio
- a notes folder containing prompts, decisions, sources, and evaluations

Free limits change, so confirm them in the [verified tool directory](resources/free-tools.md).

## When you are ready

Build something you personally need. A tiny useful tool teaches more than ten disconnected demos. Write a one-page brief, build the smallest version, ask three people to use it, and record where they get stuck.

If you learn best by doing, start with [Lab 01: Prompt bake-off](labs/01-prompt-bakeoff.md). Use the [FAQ](FAQ.md) when a term or decision blocks you.

[Next: AI without the hype →](guide/01-ai-without-the-hype.md)
