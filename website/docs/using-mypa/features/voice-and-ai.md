---
sidebar_position: 4
title: Voice and AI
---

The voice engine speaks app replies. If no command matches, the app requests a reply from local Ollama.

## Voice

The voice change command fails with `NameError` when it calls `voice_change`. The command does not change the default voice.

On Linux, the app uses Piper and the `en_US-amy-low` model. A voice keyword does not select a different Piper model. On other platforms, each `speak` call creates a pyttsx3 engine. It selects `voices[1]` if a second voice exists, or `voices[0]` if only one voice exists.

When the phrase contains `voice`, the app asks for `female` or `male`. A phrase with `female` or `male` alone can call the broken function without that prompt. See [voice and audio](../../technical-guides/voice-and-audio.md) for the engine settings.

## AI fallback

When no keyword matches, the app sends the lowercase phrase to local Ollama. Taskmate AI appends `Please answer in 50 words or less.` and asks for `num_predict=100`. It reads the response stream and joins the text chunks.

The app keeps the first 50 whitespace-separated words if the reply is longer. It adds `...` after those words. It prints the result with the prefix `Ollama:` and passes it to `speak`. It also passes `[Ollama error: ...]` and `[Ollama exception: ...]` to `speak` if the request fails.

Each request contains one prompt. The app sends no conversation history or `system` message. See [Ollama integration](../../technical-guides/ollama-llm.md) for the endpoint and the 30-second request timeout.
