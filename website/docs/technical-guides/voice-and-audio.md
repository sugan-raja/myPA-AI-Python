---
sidebar_position: 6
title: Voice and audio
---

Vosk converts microphone input to text. The operating system determines which voice engine speaks the response.

## Microphone input

The listener loads `vosk-model-small-en-us-0.15` during import. `takeCommand` uses the default PyAudio input device. Its format is `paInt16` at 16 kHz, with one channel. It opens the stream with `frames_per_buffer=8000` and reads 4000 frames per call with overflow exceptions off.

`KaldiRecognizer.AcceptWaveform` tells the listener when it has a result to read. The listener reads `text` from `rec.Result()`. An empty result causes another read. There is no push-to-talk key or time limit for the loop.

After an exception in the read loop, the listener prints `Microphone Error: {error}`. If it completes cleanup, it returns `"None"` as a string. Stream creation and the call to start the stream occur before the `try` block. Cleanup has no `finally` block.

## Voice output

| Platform | Engine and input | Output and parameters |
| --- | --- | --- |
| Linux | `./piper/piper` with `en_US-amy-low.onnx` | Writes `temp_voice.wav`, calls `aplay -q`, then removes the file. |
| Other | A new pyttsx3 engine per `speak` call | Sets `rate=190` and `volume=1`. Uses voice index 1 if available, or index 0. |

Linux uses `subprocess.run` with `shell=True` and calls `os.system` for playback. The command does not safely separate input text from shell syntax. See the [Linux safety notice](../getting-started/configuration.md#linux-voice-output). A fix can pass Piper arguments without a shell and supply the text on standard input.

The [voice change command](../using-mypa/features/voice-and-ai.md#voice) cannot update these settings.
