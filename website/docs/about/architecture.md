---
sidebar_position: 1
title: Architecture
slug: /technical-guides/architecture
---

Taskmate AI uses one synchronous Python loop. It converts a microphone phrase to text, selects a handler, and waits for that handler to finish. A handler can read a second phrase or call an external service.

## Command path

```text
Start
  |
  v
Load Vosk -> wishme() -> Ollama warm-up
  |
  v
takeCommand() -> lowercase -> dispatch()
                                  |
                                  +-> first match -> handler -> optional speak()
                                  |                     |
                                  |                     +-> optional takeCommand()
                                  |
                                  +-> no match -> Ollama -> speak()
                                  |
                                  +-> exit match -> wishme_end() -> quit()
```

The loop starts again after a handler or Ollama returns. `main.dispatch` calls each condition in order with the same query. See the [command table](../using-mypa/commands.md#command-order) for the order. The dispatcher ignores the handler return value.

## Component boundaries

- `handlers.listener` owns input and the startup and exit greetings.
- `handlers.voice.speak` sends text to the terminal and the platform voice engine.
- Command handlers use the usual contract `handle(query) -> None`. The system handler can return `EXIT`, which does not stop the loop.
- `main.ollama_query` handles requests to Ollama. A matched command does not use Ollama.
- The [configuration reference](../getting-started/configuration.md#values-in-the-source) lists the fixed values in these components.

The app has no global error handler for command failures. It does not define personas, a sandbox, or a database. The [privacy page](../privacy.mdx) lists the local files and network destinations.
