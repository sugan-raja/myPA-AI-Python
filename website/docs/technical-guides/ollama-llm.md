---
sidebar_position: 5
title: Ollama integration
---

Taskmate AI calls Ollama on the same computer to answer phrases that do not match a command. After the model download, local inference does not require an internet connection. Keyword handlers do not need Ollama to run, but startup still makes a warm-up request.

## Check the local service

1. Install Ollama with the [installation procedure](../getting-started/installation.md#install-the-models).
2. Make sure that Ollama runs on `localhost:11434`.
3. Make sure that `ollama list` shows `qwen2.5:0.5b`.

To use another local model, download it first. Change both the default model in `ollama_query` and the model argument in the startup call.

## Request and response

`ollama_query` sends a `POST` to `http://localhost:11434/api/generate`. The warm-up prompt is `Hello`. The example shows the JSON fields in a request.

```json
{
  "model": "qwen2.5:0.5b",
  "prompt": "Hello\n\nPlease answer in 50 words or less.",
  "num_predict": 100
}
```

The app uses `requests.post(..., timeout=30, stream=True)`. It reads each nonempty line as JSON and appends the value of `response` when present. The request has no history or `system` field. The `timeout` is a request timeout, not a total limit for the full stream.

See the [Ollama generate API](https://docs.ollama.com/api/generate) for other request fields.

Startup ignores the return value of the warm-up request. It prints `Ollama model ready.` even if the request returns an error string. See [AI fallback](../using-mypa/features/voice-and-ai.md#ai-fallback) for output limits and [privacy](../privacy.mdx) for data use.
