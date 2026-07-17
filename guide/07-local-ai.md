# 07 · Local AI

> **Outcome:** Know when local models help, what hardware affects, and how to start without turning it into a research project.

[← Automation](06-workflows-and-automation.md) · [Contents](../NAVIGATION.md) · [Next: Build AI apps →](08-building-ai-apps.md)

## Why run AI locally?

- private/offline-friendly work after the model is downloaded
- predictable inference cost for repeated use
- access to open-weight models and experimentation
- low-latency integrations on your own network
- control over model version and availability

Local is not automatically secure. Your operating system, apps, logs, backups, model files, plugins, and network configuration still matter.

## The easiest starting options

| Tool | Best for | Official source |
|---|---|---|
| Ollama | command-line use, local API, integrations | [ollama.com](https://ollama.com/) |
| LM Studio | visual model discovery/chat and a local API | [LM Studio](https://lmstudio.ai/download) |
| Hugging Face | finding model cards, licenses, files, and demos | [Hugging Face](https://huggingface.co/) |

LM Studio states that downloaded models can run offline and local chats/documents stay on the device. Read its [offline documentation](https://lmstudio.ai/docs/app/offline). Ollama provides a simple model library and local runtime. Each model has its own license, capabilities, and hardware needs.

## Hardware in plain language

- **Memory/VRAM limits model size.** Quantized models use fewer resources with some quality tradeoff.
- **GPU acceleration improves speed.** CPU-only use can work for small models but may feel slow.
- **Context uses memory too.** A model that loads may still struggle with a very long context.
- **Model size is not quality by itself.** Training, data, architecture, and task fit matter.

Rough expectations vary widely by runtime and quantization. Let the tool's compatibility estimate guide the first download instead of using a universal RAM chart.

## First session with Ollama

After installing from the official site:

```bash
ollama run <model-name>
```

Choose a currently supported small instruct model from the [Ollama library](https://ollama.com/library). Start small, confirm speed and quality, then try a larger model only if needed. Avoid copying commands that pipe unknown remote scripts into a shell unless you have reviewed and trust them.

Ollama exposes a local API, which makes it useful for private prototypes. Keep it bound to localhost unless you intentionally configure authentication and network controls.

## First session with LM Studio

1. Install from the official download page.
2. Use Discover to choose a compatible model.
3. Start with a small, well-documented instruct model.
4. Test three real prompts and measure speed and quality.
5. If building an app, enable the local server and keep it private by default.

## Choosing a local model

Read the model card. Check:

- task: general instruction, code, vision, embeddings, or another specialty
- license: personal, commercial, redistribution, and attribution terms
- supported languages and context size
- tool/function calling if your app needs actions
- quantization/format supported by your runtime
- creator-provided usage template
- known safety and quality limitations

Do not download files from untrusted mirrors. Model files are software supply-chain inputs.

## Local document chat

A useful local setup can:

1. split approved documents into passages
2. create embeddings for those passages
3. retrieve relevant passages for a question
4. ask the model to answer only from the retrieved text
5. show the passage/file for verification

Even locally, protect the index and generated logs because they may reveal document contents.

## Hybrid strategy

Use local models for private drafts, extraction, repetitive tasks, or offline access. Escalate a redacted problem to a cloud model when quality requirements exceed local performance. Keep a provider-neutral interface if you are building software so the model can be swapped.

## Troubleshooting

| Problem | Try |
|---|---|
| model will not load | choose smaller/stronger quantization; close memory-heavy apps |
| painfully slow | smaller model, shorter context, GPU acceleration |
| poor instructions | verify correct chat template and use an instruct model |
| repeats or rambles | lower output limit, clearer stop condition, different model |
| app cannot connect | check local server port, host, firewall, and API format |
| context ignored | remove noise, retrieve smaller passages, place rules near the task |

## Local AI checklist

- [ ] model came from a trusted source
- [ ] license fits the use
- [ ] runtime is updated
- [ ] server is not unintentionally public
- [ ] sensitive prompts are not copied into telemetry or logs
- [ ] model passes a small real-task evaluation
- [ ] backups and disk encryption match the data sensitivity

[Next: Build an application around AI →](08-building-ai-apps.md)
