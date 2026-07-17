# Free AI tools, with the limits made clear

**Last verified:** 2026-07-17

[← Contents](../NAVIGATION.md) · [How to choose](model-picker.md)

> [!IMPORTANT]
> Plans, limits, regions, model access, and data terms change often. Open the linked official page before depending on a tool. “Free” here means a $0 plan, limited recurring credits, a zero-priced API route, or software you can run on your own hardware. It does not mean unlimited.

## Legend

| Mark | Meaning |
|---|---|
| 🟢 | recurring $0 plan or local software |
| 🟡 | limited credits/requests, availability, or important restriction |
| 🖥️ | can run locally after download |
| 🔐 | privacy depends on configuration/plan; review current terms |

## General chat and research

| Tool | Free access checked | Good for | Important limit | Official source |
|---|---|---|---|---|
| ChatGPT | 🟢🟡 Free plan | web search, files, data analysis, images, general work | message/tool limits can vary | [Free tier FAQ](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq) |
| Claude | 🟢🟡 Free, $0 | writing, analysis, documents, code | “limited occasional use”; limits vary | [Choose a Claude plan](https://support.claude.com/en/articles/11049762-choose-a-claude-plan) |
| Microsoft Copilot | 🟢 | web-grounded everyday assistance | Microsoft 365 work features require eligible plans | [Free vs Microsoft 365 Copilot](https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365) |
| Google AI Studio | 🟢🟡 | trying Gemini models and prototyping API prompts | free tier/rate limits vary by model; production terms differ | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) |

Use a general assistant as your front door. Do not create four accounts before you have a task one tool cannot handle.

## Coding and vibe coding

| Tool | Free access checked | Good for | Important limit | Official source |
|---|---|---|---|---|
| GitHub Copilot Free | 🟢🟡 | editor completion/chat and learning | 2,000 completions + 50 chat requests monthly in checked plan | [Copilot plans](https://github.com/features/copilot/plans) |
| Cursor Hobby | 🟢🟡 | agentic editing and autocomplete | limited agent requests and tab completions | [Cursor pricing](https://cursor.com/pricing) |
| Windsurf/Devin | 🟢🟡 | editor agent, inline edits, tab | light agent quota and limited model availability | [Windsurf pricing](https://windsurf.com/pricing) |
| Replit Starter | 🟢🟡 | browser-based building and simple hosting | daily Agent credits and limited publishing/resources | [Replit pricing](https://replit.com/pricing) |
| v0 Free | 🟢🟡 | web UI generation and Vercel deployment | $5 monthly credits and checked limit of 7 messages/day | [v0 pricing](https://v0.dev/pricing) |
| Bolt Free | 🟢🟡 | full-stack prototypes in a browser | checked limits: 300K tokens/day, 1M/month | [Bolt pricing](https://bolt.new/pricing) |
| Lovable Free | 🟢🟡 | prompt-built web apps | checked: 5 daily build credits, up to 30/month; other credit limits | [Lovable pricing](https://lovable.dev/pricing) |

### Important retirement note

[Firebase Studio](https://firebase.google.com/docs/studio) is being sunset on **2027-03-22**. Google states that new workspace creation and signup were disabled from **2026-06-22**, with migration paths to Google AI Studio or Google Antigravity. It is not recommended here for a new project. Read the [official lifecycle/pricing notice](https://firebase.google.com/docs/studio/pricing).

### A free beginner stack

1. GitHub repository for version history.
2. Copilot Free or Cursor Hobby for focused edits.
3. A free general assistant for planning/explanation.
4. Vercel, Netlify, Cloudflare Pages, or GitHub Pages where their current free terms fit.
5. Local development and tests as the source of truth.

Check deployment limits and commercial-use terms before launch. Free hosting can sleep, cap bandwidth/build minutes, or exclude certain uses.

## Local AI

| Tool | Free access checked | Good for | Important limit | Official source |
|---|---|---|---|---|
| Ollama | 🟢🖥️ | local models, local API, CLI integrations | you provide compatible hardware; model licenses vary | [Ollama](https://ollama.com/) |
| LM Studio | 🟢🖥️ | visual local chat, model discovery, local API | hardware/model license; optional online features differ | [LM Studio](https://lmstudio.ai/download) |
| Hugging Face Hub/Spaces | 🟢🟡 | discovering models/datasets and sharing demos | free CPU Basic Spaces; storage/compute limits apply | [Hugging Face pricing](https://huggingface.co/pricing) |

LM Studio's [offline guide](https://lmstudio.ai/docs/app/offline) says downloaded-model chats and local document processing stay on the device. That does not cover every optional online feature or the security of your device.

## Free or limited model APIs

| Tool | Free access checked | Good for | Important limit | Official source |
|---|---|---|---|---|
| Gemini API | 🟢🟡 | prototype text/multimodal apps | free tier exists for listed models; quotas and data terms vary | [Pricing](https://ai.google.dev/gemini-api/docs/pricing), [rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) |
| OpenRouter Free Models Router | 🟢🟡 | experimentation across free model routes | low rate limits, variable availability/latency; web search costs extra | [Free router](https://openrouter.ai/docs/guides/routing/routers/free-router) |
| Hugging Face Spaces CPU Basic | 🟢🟡 | public demos and learning | CPU only, sleeping/resource limits; public by default unless plan supports privacy | [Pricing](https://huggingface.co/pricing) |
| local OpenAI-compatible servers | 🟢🖥️ | private prototypes without per-call fees | your hardware, uptime, and model quality | [LM Studio local server](https://lmstudio.ai/docs/app/offline), [Ollama](https://ollama.com/) |

Do not design a production service that assumes a free model will always be available. Add a budget, fallback behavior, and provider-neutral boundary.

## Images and design

| Tool | Free access checked | Good for | Important limit | Official source |
|---|---|---|---|---|
| Adobe Firefly | 🟢🟡 | image/design generation and editing | free plan has limited daily generations | [Firefly plans](https://www.adobe.com/products/firefly/plans.html) |
| Canva Free AI | 🟢🟡 | layouts and accessible design workflow | checked shared allowance: up to 200 Standard or 20 Premium AI uses | [Canva pricing](https://www.canva.com/pricing/) |
| Ideogram Free | 🟢🟡 | image generation, especially design exploration | checked free tier: 10 credits/week | [Ideogram pricing](https://ideogram.ai/pricing) |
| Ollama image generation | 🟡🖥️ | experimental local image generation | official post says experimental and platform support is evolving | [Ollama image generation](https://ollama.com/blog/image-generation) |

Review output rights, model-specific terms, real-person consent, and disclosure requirements. Free plans may make generations public or restrict priority, privacy, resolution, or commercial use.

## Automation and supporting tools

Many useful workflows do not need a specialized “AI app”:

| Tool type | Free/open options | Use |
|---|---|---|
| version control | Git + GitHub free repositories | save prompts, specs, code, and decisions |
| workflow automation | n8n Community Edition, Activepieces Community Edition | connect triggers and APIs on your infrastructure |
| data/transforms | Python, Node.js, jq, SQLite | deterministic validation and processing |
| media processing | FFmpeg, ImageMagick, Audacity | exact, repeatable media edits |
| containers | Docker Engine alternatives/Podman | reproducible local services |
| evaluation | promptfoo and ordinary test frameworks | compare prompts/models on saved cases |

Open-source software still has licenses, maintenance needs, and infrastructure costs. Use the project's official installation and security documentation.

## Choose safely

Before creating an account or uploading a file:

- [ ] confirm the current free allowance on the official pricing page
- [ ] check whether prompts/files are used for training or retained
- [ ] check whether outputs or projects are public by default
- [ ] confirm export and deletion options
- [ ] read commercial-use and generated-media terms
- [ ] keep secrets and unnecessary personal data out
- [ ] know the paid cost if the workflow becomes important
- [ ] keep a fallback or export path

## Maintenance policy

A free-tier claim should be updated when an official source changes. Contributions should include the source URL, date checked, region if relevant, and the exact limitation. Marketing roundups are not sufficient evidence.
