---
sidebar_position: 10
title: Known issues
---

The suggested changes below describe possible fixes, not current behavior.

## Runtime failures

| Condition | Result | Suggested change |
| --- | --- | --- |
| A voice choice calls `voice_change`. | Local `voices` and `engine` in `speak` are not module state. The change call raises `NameError`. | Keep explicit backend state or remove the unsupported command. |
| `psutil.sensors_battery()` returns `None`. | `battery.percent` raises `AttributeError`. | Check for `None` before you use the value. |
| The app reads a reminder before `data.txt` exists. | The read can raise `FileNotFoundError`. | Give a distinct response for an empty list. |
| The working directory does not contain `about.txt`. | Developer information can stop the app. | Resolve the path from the source directory. |
| The about or reminder handler opens a text file. | `open()` uses the platform default encoding. | Set an explicit encoding. |
| A command handler raises an uncaught error. | The main loop stops. | Handle expected exceptions in each handler. |
| The microphone read fails and cleanup succeeds. | `takeCommand()` returns `"None"`. The main loop converts it to `none`, which selects Ollama. | Use a separate failure value and skip dispatch on failure. |
| Microphone setup or cleanup fails. | Setup occurs before the `try`. Cleanup is not in `finally`. There is no listen timeout. | Use guaranteed cleanup and a bounded input wait. |
| A request to Open-Meteo or Wikipedia stalls. | The handlers supply no explicit request timeout. | Set finite timeouts where the libraries permit them. |

## Command effects

- A substring match can select a command by accident. See [command order and examples](../using-mypa/commands.md). Examples include `hi` and `hii`, `nothing`, `goodnight`, `cpu temperature`, `update`, `candidate`, and `sometimes`. A fix needs explicit match boundaries and tests for priority.
- `male` is a substring of `female`. The voice handler checks `female` first. Retain that precedence if a fix still uses substring checks.
- The Wikipedia filter can change a topic because it removes strings inside words. Use word boundaries instead. See [search](../using-mypa/features/web-and-email.md#wikipedia-summary).
- The [system handler](../using-mypa/features/desktop-tools.md#system-control) uses Windows-specific commands and paths. It passes `shutdown -1` instead of the documented `/l`. It uses `os.startfile` on `songs[1]` in `C:\Music`. It needs platform checks, a music path setting, a list length check, and confirmation.
- The [email handler](../using-mypa/features/web-and-email.md#email) has a fixed recipient, `reciever@xyz.com`, and adds no subject. There is no confirmation. A fix needs explicit recipient selection, message headers, and a review step.
- The Linux voice path can interpret response text as shell syntax. It uses `shell=True` for Piper and `os.system` for playback. See [Linux voice output](../getting-started/configuration.md#linux-voice-output) for the precaution and proposed fix.
- `DEBUG` and direct prints expose private speech and model responses in the terminal. A proposed change is to exclude speech and prompts from logs by default. See [logs and diagnostics](logging-and-debugging.md).

## Dependencies and tests

The app does not use `SpeechRecognition`. The dependency list repeats `requests` and includes Windows-only packages. See [platforms](../getting-started/platforms.md). A proposed change is to remove unused or duplicate entries and split platform dependencies.

`test_shutdown` compares against the restart command. Change its expected string to the shutdown command after you confirm the intended behavior. Voice mocks also hide part of the broken state. See [known test failures and gaps](testing.md#known-test-failures-and-gaps).

## README and spoken help

The table compares claims in the README, spoken help, and `about.txt` with current behavior.

| Claim or example | Current behavior |
| --- | --- |
| OpenWeatherMap and an API key | [Weather](../using-mypa/features/web-and-email.md#weather) uses Open-Meteo without a key. |
| Set email credentials in Python | [Configuration](../getting-started/configuration.md) uses environment variables. The recipient stays fixed. |
| Change screenshot code | `SCREENSHOT_DIR` can set the destination. |
| Google search | The [browser branch](../using-mypa/features/web-and-email.md#browser-follow-up) adds `.com` to the follow-up. |
| Add Ollama to handle open questions | `main.dispatch` already calls [Ollama](ollama-llm.md) for unmatched text. |
| `hibernate`, working voice change, and recipient choice in the README or spoken feature list | No hibernate handler exists. The voice change fails. Email uses one fixed recipient. |
| Reminder examples imply one phrase can save a note | The [reminder handler](../using-mypa/features/desktop-tools.md#reminders) asks for another phrase. It has no scheduler. |
| Text input in `about.txt` | The main loop uses the microphone and has no keyboard prompt. |
| No user data leaves the machine | The statement applies to the app's local model request, not the [network features](../privacy.mdx#network-requests). |

The [setup reference](../getting-started/configuration.md) lists the actual paths, including the fixed `C:\Music` path. Update the examples and feature string when the behavior changes.

## Names and branches

Taskmate AI is the product name in the README. `myPA-AI-Python` is the repository name and the title in `CONTRIBUTING.md`. `about.txt`, the startup and identity replies, and the `myPA:` prefix still use `myPA`. The greeting handler strips `mypa`. The [exit table](../using-mypa/commands.md#exit-phrases) explains the mixed-case exit literals and the README example.

The demo filename uses `TaskMate`. The [credits](../credits.mdx) link to the original Jarvis project. The default branch is `master`, as shown by `git symbolic-ref refs/remotes/origin/HEAD`. There is no `origin/main` in the repository branch list.

A proposed runtime rename needs coordinated changes to spoken strings, command checks, `about.txt`, tests, and examples.
