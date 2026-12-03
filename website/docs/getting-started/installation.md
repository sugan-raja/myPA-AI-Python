---
sidebar_position: 1
title: Installation
---

Python 3, a microphone, and a local Vosk model are necessary to use Taskmate AI. The dependency list targets Windows. If you use Linux or macOS, see [platforms](platforms.md) before you install the packages.

## Install the Python packages

1. Install [Git](https://git-scm.com/downloads).
2. Install [Python 3](https://www.python.org/downloads/).
3. In a terminal, make sure that the interpreter is available.

   ```powershell
   python --version
   ```

   If Windows does not find `python`, try `py -3 --version`. If that works, use `py -3` in place of `python` below.

4. Clone the repository.

   ```powershell
   git clone https://github.com/sugan-raja/myPA-AI-Python.git
   ```

5. Change to the repository root.

   ```powershell
   cd myPA-AI-Python
   ```

6. Install the packages for that interpreter.

   ```powershell
   python -m pip install -r requirements.txt
   ```

## Install the models

1. Download `vosk-model-small-en-us-0.15.zip` from the [Vosk model list](https://alphacephei.com/vosk/models).
2. Extract it into the repository root.
3. Make sure that `vosk-model-small-en-us-0.15` is next to `main.py`.

If you want answers for phrases without a keyword match, do these steps:

1. Install [Ollama](https://ollama.com/download).
2. If the Ollama service is not active, start it in a second terminal with `ollama serve`.
3. Download [Qwen2.5 0.5B](https://ollama.com/library/qwen2.5:0.5b) in the first terminal.

   ```text
   ollama pull qwen2.5:0.5b
   ```

On Linux, the program expects the Piper executable at `./piper/piper` and `aplay` on `PATH`. The repository contains `en_US-amy-low.onnx` and its JSON file. See [Linux prerequisites](platforms.md#linux) and the [Linux safety notice](configuration.md#linux-voice-output).

## Start from the repository root

Read the [configuration precautions](configuration.md#precautions) before you start the app.

1. From the directory that contains `main.py`, run:

   ```powershell
   python main.py
   ```

2. Make sure the terminal shows `Model loaded successfully.`.
3. When you see `myPA: Listening... (Speak now)`, speak the phrase “what is the current time”.
4. Make sure the app gives the time.
5. At the next main prompt, speak the word `bye` to stop the app.

If setup fails, see [troubleshooting](troubleshooting.md).
