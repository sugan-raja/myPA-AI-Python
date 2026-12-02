---
sidebar_position: 1
title: Conversation basics
---

Taskmate AI opens the microphone when it waits for a phrase. You do not need a wake word or a push-to-talk key. The microphone can wait without a time limit. The app closes the stream after it gets text, then opens it again for the next input.

## Startup and exit

The app loads Vosk before it speaks. It says `Welcome Back`, gives a greeting with `sir`, and identifies itself as `myPA`. It then makes the Ollama warm-up request. The terminal shows `myPA: Listening... (Speak now)` when the input stream starts.

To stop the app, speak the word `bye` at the main prompt. The app gives the reply `signing off` before its final greeting. Other exit phrases and their exceptions are in the [command list](commands.md#exit-phrases).

## Follow-up prompts

The main loop converts recognized text to lowercase before it selects a handler. Some handlers ask for a second phrase. For example, the weather handler asks for a city. The handler uses that response directly, so the main command list does not apply to it.

The app does not keep conversation history. An [Ollama reply](features/voice-and-ai.md#ai-fallback) does not include earlier turns. A [reminder](features/desktop-tools.md#reminders) stores a separate note on disk.
