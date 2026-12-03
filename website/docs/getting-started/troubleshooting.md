---
sidebar_position: 4
title: Troubleshooting
---

Use the first terminal error to identify the failing component. The main loop does not catch errors from command handlers. An unhandled error stops the app.

## `Error: Please download the model and place it at vosk-model-small-en-us-0.15`

Make sure that the Vosk model directory is next to `main.py`. Start Python from that directory. The listener examines the path before the startup greeting.

## `Microphone Error:`

Make sure that the default input device is the correct microphone. Make sure that the app has permission to use it. If PyAudio cannot open the stream, the app can stop without this message. See [voice and audio](../technical-guides/voice-and-audio.md).

## `myPA: Listening... (Speak now)` stays on the screen

Make sure that the microphone input level is not zero. Speak one short phrase after the prompt. The listener has no time limit for silence. To stop the process from the terminal, press Ctrl+C.

## `Piper TTS Error:` or `pyttsx3 Error:`

On Linux, make sure that the executable and model are at the [configured paths](configuration.md#values-in-the-source). Make sure that `aplay` is available. On another platform, make sure that the system speech engine is available. The terminal can still show the reply after an output error.

## `[Ollama error: ...]` or `[Ollama exception: ...]`

Make sure that Ollama is active on the configured port. Make sure that the local Ollama model list contains `qwen2.5:0.5b`. The app can show `Ollama model ready.` after a connection error. See [Ollama integration](../technical-guides/ollama-llm.md).

## `Unable to send email check the address of the recipient`

Do not repeat the command to do a test. It can send the next recognized phrase to the fixed recipient. Read the [email configuration](../using-mypa/features/web-and-email.md#email). The message also covers errors unrelated to the address.

## App exits after a command

If the terminal shows `NameError`, `AttributeError`, or `FileNotFoundError`, check [known issues](../technical-guides/known-issues.md). Common causes include a voice change, a missing battery, or an attempt to read a missing reminder file.
