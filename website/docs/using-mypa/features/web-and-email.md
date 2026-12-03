---
sidebar_position: 3
title: Web and email
---

The weather, search, and email commands use external services. The [privacy page](../../privacy.mdx#network-requests) lists the data they send.

## Weather

The app gets current weather from Open-Meteo. The source does not send an API key.

1. Speak the word `weather`.
2. When the app asks `tell me which city`, speak the city name.

Open-Meteo geocoding returns coordinates for the first city match. The handler sends those coordinates to the forecast endpoint with `current_weather=true`. It uses `int()` to remove the fraction from the Celsius temperature. A table maps World Meteorological Organization (WMO) codes to phrases. For a code outside the table, the app says `unknown conditions`.

The app does not set an HTTP timeout for either request. If the city search returns no result, it names the city in the error. If a request or data lookup fails, it reports a connection problem.

### Weather codes

| WMO code | Phrase in the reply |
| --- | --- |
| 0 | `clear skies` |
| 1 | `mainly clear skies` |
| 2 | `partly cloudy skies` |
| 3 | `overcast skies` |
| 45 | `foggy conditions` |
| 48 | `depositing rime fog` |
| 51 | `light drizzle` |
| 53 | `moderate drizzle` |
| 55 | `dense drizzle` |
| 61 | `slight rain` |
| 63 | `moderate rain` |
| 65 | `heavy rain` |
| 71 | `slight snow fall` |
| 73 | `moderate snow fall` |
| 75 | `heavy snow fall` |
| 77 | `snow grains` |
| 80 | `slight rain showers` |
| 81 | `moderate rain showers` |
| 82 | `violent rain showers` |
| 85 | `slight snow showers` |
| 86 | `heavy snow showers` |
| 95 | `thunderstorms` |
| 96 | `thunderstorms with slight hail` |
| 99 | `thunderstorms with heavy hail` |

## Search and websites

The app can request a Wikipedia summary or ask the browser to open a `.com` name. It does not send a Google search.

### Wikipedia summary

Include `wikipedia` and a topic in the same phrase. The handler uses `replace()` to remove `wikipedia`, `search`, `what`, `when`, `where`, `who`, and `is`. This also removes those strings inside other words. It passes the result to `wikipedia.summary` with `sentences=2`.

If Wikipedia reports `PageError`, the app asks for a different search. If it reports `DisambiguationError`, the app says the first alternative. The handler does not set a request timeout or catch other Wikipedia errors.

### Browser follow-up

When the phrase contains `search on google` or `open website`, the app asks `What should i search or open?`. It converts your next phrase to lowercase, adds `.com`, and calls `webbrowser.open_new_tab`. Give a name without `.com` because the handler always adds that suffix. The browser decides how to handle the result.

## Email

The `send email` command sends the next recognized phrase to `reciever@xyz.com`. The address is fixed in the source. A recipient in the first phrase has no effect.

:::caution
Do not use the command with real credentials unless you intend to send to that exact address. The app does not ask for confirmation.
:::

The sender uses Gmail SMTP at `smtp.gmail.com:587` with STARTTLS. It reads `EMAIL_USER` and `EMAIL_PASSWORD` from the environment. If you configure a Gmail account, use a [Google app password](https://support.google.com/accounts/answer/185833) if the account permits one. The handler sends the follow-up as raw message content. It does not add a subject or other message headers.

On success the app says `Email has sent`. On error it prints the exception and says `Unable to send email check the address of the recipient`.
