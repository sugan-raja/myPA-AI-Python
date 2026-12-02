---
sidebar_position: 2
title: Configuration
---

Taskmate AI reads three environment variables. It does not read a configuration file or load `.env` automatically.

| Variable | Default | Effect |
| --- | --- | --- |
| `EMAIL_USER` | None | Gmail address for SMTP authentication and the sender address. |
| `EMAIL_PASSWORD` | None | Gmail app password for SMTP authentication. See [email](../using-mypa/features/web-and-email.md#email). |
| `SCREENSHOT_DIR` | `~/screenshots` | Directory for [screenshots](../using-mypa/features/desktop-tools.md#screenshots). |

Set a variable in the environment that starts Python. Do not put credentials in the source files. The [privacy page](../privacy.mdx#local-files-and-secrets) lists files to keep out of Git.

## Precautions

:::caution
Do not test shutdown, restart, sign-out, or email by voice. The app can take action on a keyword in a longer phrase. The app has no sandbox or confirmation step for those actions.
:::

- Leave Gmail credentials unset unless you intend to use [email](../using-mypa/features/web-and-email.md#email).
- Keep private speech away from the microphone when the app waits for input.
- Stop the app before a conversation that could contain a [command keyword](../using-mypa/commands.md).
- Remove private data before you share terminal text.
- Check screenshots and reminder files for private data before you share them.

The [privacy page](../privacy.mdx) explains what the app saves and sends.

### Linux voice output

Do not use the Linux voice output path with text from an untrusted source.

The `speak` function does not safely separate input text from shell syntax. This can cause command execution with the permissions of the app. A fix can pass Piper arguments without a shell and send the text on standard input.

## Values in the source

| Setting | Value |
| --- | --- |
| Ollama endpoint and model | `http://localhost:11434/api/generate`, `qwen2.5:0.5b` |
| Ollama output and timeout | `num_predict=100`, `timeout=30`, 50-word instruction and output limit |
| Vosk model directory | `vosk-model-small-en-us-0.15` |
| Linux audio paths | `./piper/piper`, `en_US-amy-low.onnx`, `temp_voice.wav` |
| About and reminder files | `about.txt`, `data.txt` |
| Windows music directory | `C:\Music` |
| SMTP endpoint and recipient | `smtp.gmail.com:587`, `reciever@xyz.com` |

The current working directory (CWD) is the directory from which you run Python. The app resolves the Vosk, Piper, about, and reminder paths against it. Launch Python from the repository root.
