---
sidebar_position: 9
title: Logs and diagnostics
---

Taskmate AI writes diagnostics to the terminal. `logging.basicConfig` sets the level to `DEBUG`. The app does not set a log file or remove sensitive data from its output.

| Text | What it shows |
| --- | --- |
| `Loading Vosk Model into memory...` | The listener checks the model path during import. |
| `You said: ...` | The listener got text from Vosk. |
| `Recognized speech/text: ...` | The dispatcher received text and logged it at `INFO`. |
| `Dispatching to handler: ...` | The first matching route selected a handler. |
| `No handler matched. Using Ollama fallback.` | The dispatcher did not find a keyword match. |
| `Sending prompt to Ollama: ...` and `Ollama response: ...` | The app logs prompt text and the full model reply at `DEBUG`. |
| `Microphone Error: ...` | An exception occurred in the read loop. |
| `Piper TTS Error: ...` or `pyttsx3 Error: ...` | The app caught an exception in the voice backend. |
| `[Ollama error: ...]` or `[Ollama exception: ...]` | The fallback presents a request failure as a reply. |

The app also uses `print` for status and feature results. A lower log level alone does not remove printed data. See [privacy](../privacy.mdx#terminal-output) before you share output.
