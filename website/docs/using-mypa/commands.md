---
sidebar_position: 2
title: Commands
---

The app selects the first keyword match in the order below. A keyword can match inside another word. The app does not require a separate word or check whether you said “do not”.

:::caution
Do not say system control or email phrases to test recognition. The app does not ask for confirmation. See the [configuration precautions](../getting-started/configuration.md#precautions).
:::

## Command order

| Order | Exact text checked by `dispatch` | Handler or result |
| --- | --- | --- |
| 1 | `time`, `date` | [Time and date](features/everyday-commands.md#time-and-date) |
| 2 | `tell me about yourself`, `about you`, `who are you`, `yourself` | [App information](features/everyday-commands.md#about-the-app) |
| 3 | `developer`, `father`, `who develop you` | [Developer information](features/everyday-commands.md#about-the-app) |
| 4 | `cpu and battery`, `battery`, `cpu` | [System information](features/desktop-tools.md#system-information) |
| 5 | `weather`, `temperature` | [Weather](features/web-and-email.md#weather) |
| 6 | `wikipedia`, `search on google`, `open website` | [Search](features/web-and-email.md#search-and-websites) |
| 7 | `send email` | [Email](features/web-and-email.md#email) |
| 8 | `logout`, `restart`, `shut down`, `play songs` | [System control](features/desktop-tools.md#system-control) |
| 9 | `create a reminder list`, `reminder`, `do you know anything`, `remember` | [Reminders](features/desktop-tools.md#reminders) |
| 10 | `screenshot` | [Screenshots](features/desktop-tools.md#screenshots) |
| 11 | `tell me a joke`, `joke` | [Jokes](features/everyday-commands.md#jokes) |
| 12 | `tell me your powers`, `help`, `features` | [Feature list](features/everyday-commands.md#feature-list) |
| 13 | `hii`, `hello`, `goodmorning`, `goodafternoon`, `goodnight`, `morning`, `noon`, `night` | [Greetings](features/everyday-commands.md#greetings) |
| 14 | `voice`, `male`, `female` | [Voice](features/voice-and-ai.md#voice), change fails |
| 15 | `i am done`, `bye bye myPA`, `go offline myPA`, `bye`, `nothing` | [Exit](#exit-phrases) |
| None | No match | [Ollama fallback](features/voice-and-ai.md#ai-fallback) |

## Exit phrases

At the main prompt, `bye`, `i am done`, and `nothing` select exit if no earlier keyword matches. The lowercase input `bye bye mypa` also exits because it contains `bye`. The two mixed-case checks in row 15 cannot match lowercased microphone input directly.

`go offline mypa` alone does not exit. The README example `bye bye taskmate` exits through `bye`. There is no separate Taskmate AI exit keyword.

## Other matches and gaps

- `sometimes` selects time. `update` and `candidate` select date.
- `cpu temperature` selects CPU and battery, before weather.
- `goodnight` selects the greeting handler. `hi` alone selects Ollama, whereas `hii` selects a greeting.
- `hibernate` alone selects Ollama. The app has no hibernate handler.
- `change voice to female` selects voice and asks a follow-up because it contains `voice`. The handler checks `female` before `male`.
- A question such as `who is Iron Man` does not select Wikipedia unless a search keyword occurs in the phrase.
