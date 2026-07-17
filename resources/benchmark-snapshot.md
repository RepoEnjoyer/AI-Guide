# AI benchmark snapshot

**Verified:** 2026-07-17

This page freezes a few current leaderboard observations so the guide has a dated reference. It is not a permanent ranking. Open the live source before choosing a model.

## Snapshot table

| Capability | Source | Leading snapshot | Notes |
|---|---|---|---|
| blind text preference | [LMArena Text](https://lmarena.ai/leaderboard/text) | Claude Fable 5: **1507 ± 7**; Claude Opus 4.6 Thinking: **1504 ± 4** | 7,348,702 votes, 376 models shown in checked snapshot |
| creative writing preference | [LMArena Creative Writing](https://lmarena.ai/leaderboard/text/creative-writing) | Claude Fable 5: **1512 ± 16**; Claude Opus 4.6 Thinking: **1500 ± 7** | human preference, not factuality |
| intelligence composite | [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) | Claude Fable 5 and GPT-5.6 Sol variants led; Kimi K3 close behind | live composite; score/version can update frequently |
| agentic capability | [Artificial Analysis Agentic](https://artificialanalysis.ai/models/capabilities/agentic) | GPT-5.6 Sol max: **54**; Claude Fable 5: **53**; GPT-5.6 Sol xhigh: **52** | configuration and agent harness matter |
| contamination-resistant mixed tasks | [LiveBench](https://livebench.ai/) | GPT-5.2 High: **74.6**; Claude 4.6 Opus Thinking High Effort: **74.5**; GPT-5.6 Luna Max Effort: **74.3**; GPT-5.2 Codex: **74.0** | very close scores; inspect categories |
| real-repo coding | [SWE-bench Verified](https://www.swebench.com/verified.html) | use the live leaderboard | Verified is a human-filtered set of 500 real GitHub issues; harness/budget are essential context |
| text-to-image preference | [LMArena Image](https://lmarena.ai/leaderboard/text-to-image) | GPT Image 2 (medium): **1385 ± 5** | 5,690,661 votes, 74 models shown |
| image editing preference | [Artificial Analysis Image Editing](https://artificialanalysis.ai/image/leaderboard/editing) | GPT Image 2 high: **1256**; GPT Image 1.5 high: **1254**; Nano Banana 2: **1247** | output settings and price are separate concerns |
| text-to-video preference | [LMArena Video](https://lmarena.ai/leaderboard/text-to-video) | Gemini Omni Flash: **1527 ± 13**, preliminary; Seedance 2.0 720p: **1482 ± 10** | 533,418 votes, 42 models shown |

## How to cite this responsibly

Include:

- leaderboard name and direct URL
- exact model version/mode
- score and uncertainty when supplied
- date observed
- task the benchmark measures
- important setup such as tools, reasoning effort, or agent harness

Avoid “Model X is the smartest AI.” Prefer “Model X led this dated human-preference leaderboard under the listed configuration.”

## Why a top score may be wrong for you

- your task differs from the benchmark
- the leading mode may be slow or expensive
- your language/domain may be underrepresented
- provider availability and rate limits may not fit
- a close score may be statistical noise
- privacy or license requirements may disqualify it
- an agent harness may contribute much of the result

## Maintenance

When updating this page, preserve older snapshots in Git history, change the verified date, use direct primary/live sources, and note preliminary results. Do not mix scores from different benchmark revisions without explanation.
