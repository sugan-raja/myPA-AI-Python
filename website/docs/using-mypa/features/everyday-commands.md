---
sidebar_position: 1
title: Everyday commands
---

These commands give the time or date, app information, greetings, or a joke.

## Time and date

The app reads the system clock. It says the time in 24-hour format (`HH:MM:SS`). For the date, it says the day, month, and year as separate numbers.

To get the time, speak the phrase “what is the current time”. To get the date, speak the phrase “what is the current date”. If both keywords match, the handler gives only the time.

## About the app

For the app's identity, speak the phrase “who are you”. The reply starts with `I am myPA`.

For developer information, speak the phrase “tell me about your developer”. The app reads `about.txt` from the directory in which you start Python. If the file is absent, the command can stop the app. See [credits](../../credits.mdx) for ownership and attribution.

## Feature list

Speak the word `help` to hear the app's feature list. The app also prints the list.

The list contains claims that the code does not support. See [known issues](../../technical-guides/known-issues.md#readme-and-spoken-help) for the differences and [commands](../commands.md) for the actual phrases.

## Greetings

Speak `hello` or `hii` for a general greeting. The app gives the reply `what can i do for you`. `hi` alone does not select this handler.

The handler removes `mypa`, `hi`, and `hello` with `replace()`. If the result contains `morning` or `afternoon`, it uses the local hour. The same hour bands apply to [startup](../../technical-guides/api-reference.md#listener): 06:00, 12:00, and 18:00 mark changes.

`goodnight` and `noon` alone select the response `it's night sir!` at any hour. `good afternoon` alone does not match the dispatcher; `goodafternoon`, or a phrase that also contains `hello`, selects the greeting handler.

## Jokes

Speak the phrase `tell me a joke`. The handler gets a joke with `pyjokes.get_joke()`. It prints the joke and sends it to the voice output function. The handler does not make a network request.
