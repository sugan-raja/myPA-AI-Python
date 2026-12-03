---
sidebar_position: 11
title: API reference
---

These are Python functions that `main.py` calls directly. The project does not define a public Python package API.

## Dispatcher and model request

| Function | Input and return | Result and errors |
| --- | --- | --- |
| `main.dispatch(query)` | Case-sensitive `str`; returns `None` if the call completes | Invokes the first matching handler and ignores its return. Handler errors can propagate. If no match exists, the fallback prints and speaks the reply. |
| `main.ollama_query(prompt, model="qwen2.5:0.5b")` | Prompt and model ID strings; returns a string | Returns joined `response` chunks on success. A non-OK response returns `[Ollama error: STATUS]`. A request or iteration exception returns `[Ollama exception: ERROR]`. A JSON parse error logs a message and skips the line. |

See [configuration](../getting-started/configuration.md#values-in-the-source) for the fixed values and [Ollama integration](ollama-llm.md#request-and-response) for the payload.

## Listener

The listener loads `Model(model_path)` during import. If the directory is absent, it prints the missing-model error and exits with status 1.

| Function | Input and return | Output and errors |
| --- | --- | --- |
| `takeCommand()` | No arguments; returns recognized text or the string `"None"` | Prints `myPA: Listening... (Speak now)` and `You said: {text}`. Stream setup or cleanup can raise. |
| `_greet_by_hour(hour)` | Local hour; returns `None` | Says `Good Morning sir!`, `Good afternoon sir`, `Good Evening sir`, or `Goodnight sir`. |
| `wishme()` | No arguments; returns `None` | Says `Welcome Back`, calls `_greet_by_hour`, and says `myPA at your service, Please tell me how can I help you?`. |
| `wishme_end(*args, **kwargs)` | Ignores arguments; calls `quit()` | Says `signing off`, then `Good Morning`, `Good afternoon`, `Good Evening`, or `Goodnight.. Sweet dreams`. |

The hour ranges are 06:00 to 11:59, 12:00 to 17:59, and 18:00 to 23:59. Other hours select the final greeting.

## Voice functions

| Function | Input and return | Output and errors |
| --- | --- | --- |
| `handlers.voice.speak(text)` | Text; returns `None` | Prints `myPA: {text}` and sends text to Piper or pyttsx3. The backend branches print error messages for exceptions they catch. |
| `handlers.voice.voice_change(v)` | Converts `v` to an integer, or uses 0 on conversion error; returns `None` if the call completes | Raises `NameError` when it needs the undefined voice state. `done sir` is the success string in the source, not a result of a normal call. |
| `handlers.greeting._checktime(tt)` | Phrase; returns `None` | For `morning` or `afternoon`, uses the local hour. Can say `Good morning sir`, `it's Good afternoon sir`, `it's Good Evening sir`, or `it's Goodnight sir`. The other branch says `it's night sir!`. |

See [voice and audio](voice-and-audio.md) for backend parameters.

## Command handlers

Each `handle(query)` takes a string and normally returns `None`. The router applies the conditions in the [command table](../using-mypa/commands.md#command-order) before it calls these functions. A direct call bypasses those conditions.

| Module in `handlers/` | Behavior and spoken output | Error or return detail |
| --- | --- | --- |
| `datetime_handler` | `The current time is` or `The current date is`, followed by values. | Checks `time` before `date`. |
| `personal` | `here is the details: ` plus `about.txt`, or `I am myPA, your AI assistant. I am here to help you with your tasks and questions.` then `Now i hope you know me`. | A file error can propagate. |
| `system_info` | `CPU usage is at ` plus the value, then `Battery is at` and the battery value. | `None` from `sensors_battery()` causes `AttributeError`. |
| `weather` | `tell me which city`, then `In {city}, it is currently {temperature} degrees Celsius with {condition}.` | Says `I couldn't find the weather for {city}.` if the city search has no result. A caught request or data error gets `Sorry, I am having trouble connecting to the weather service right now.` |
| `search` | `What should i search or open?` for the browser branch. Otherwise says `searching...` and the Wikipedia summary. | Says `Sorry, I could not find any results for that. Please try a different search.` for `PageError`. For `DisambiguationError`, says `That search has multiple results. Please be more specific. For example: ` plus the first option. Other errors can propagate. |
| `email_handler` | `What is the message for the email`, then `Email has sent` on success. | Prints caught exceptions and says `Unable to send email check the address of the recipient`. |
| `system` | Calls a system command or says `Playing...` before it opens a file. | Returns `EXIT` for successful music launch. The dispatcher ignores it. File and platform errors can propagate. |
| `reminder` | `What is the reminder?`, then `You said to remember that` plus the note, without an added space. The read branch says `You said me to remember that: ` plus the file. | File errors can propagate. |
| `screenshot` | Saves the capture and says `Done!`. | Screen or file errors can propagate. |
| `jokes` | Prints and speaks the joke from `pyjokes.get_joke()`. | Does not catch library errors. |
| `features` | Prints and speaks `FEATURES`. | The [feature list](../using-mypa/features/everyday-commands.md#feature-list) has known mismatches. |
| `greeting` | Calls `_checktime` if relevant text remains after replacement. Otherwise says `what can i do for you`. | Uses substring replacement. |
| `voice` | For `voice`, says `for female say female and, for male say male`. | A recognized voice choice calls the broken `voice_change`. If the follow-up contains neither choice, it returns without a change. |

## Other symbols

- `handlers.email_handler._sendEmail(to, content)` sends raw content through Gmail. It returns `None` if the call completes. Missing credentials raise `RuntimeError` with `Email credentials are not configured. Please set EMAIL_USER and EMAIL_PASSWORD environment variables.` SMTP errors can also propagate.
- `handlers.weather.weather_descriptions` maps integer WMO codes to phrases. See the [weather code table](../using-mypa/features/web-and-email.md#weather-codes).
- `handlers.features.FEATURES` is the multiline list that the app reads verbatim. See `handlers/features.py` for the exact text.
- `handlers.listener.model_path` is the Vosk directory. `handlers.listener.model` is the loaded Vosk model.
