---
sidebar_position: 3
title: Handlers
---

## How handlers work

A handler is a Python function that carries out a command. Most handlers live in the `handlers/` directory and use the signature `handle(query)`.

The dispatcher checks command conditions in order. It calls the first handler whose condition matches and passes the recognized text as `query`. The dispatcher ignores the handler's return value. If no condition matches, the app sends the text to Ollama instead.

For example, “tell me a joke” selects `handlers.jokes.handle`. The handler gets a joke, prints it, and reads it aloud.

## Add the module and route

1. Fork the [repository](https://github.com/sugan-raja/myPA-AI-Python).
2. Create a branch from `master`.
3. Add a module in `handlers/`.
4. Define `handle(query)` in the module.
5. Import the module in `main.py`.
6. Register a `(condition, handler)` pair in `dispatch`.

Use `handlers.voice.speak` for speech. If the handler needs a second phrase, use `handlers.listener.takeCommand`. Keep the second phrase separate from the main dispatcher unless the design needs a new dispatch.

Select a condition that does not match inside unrelated words. Before you set its position, read the [command table](../using-mypa/commands.md#command-order). This example accepts only one full phrase.

```python
(lambda q: q == "read system status", status.handle),
```

## Check the change

1. Add a test for the expected phrase.
2. Add a test for a phrase that must select an earlier handler.
3. Add a test for missing data or a service error.
4. Run the [test suite](testing.md).
5. Update [commands](../using-mypa/commands.md).
6. Add or update the feature page.
7. Open a pull request against `master`.

For commands with side effects, add a confirmation step and mock the side effect in tests. Catch the exceptions the user can recover from. Keep user text out of shell syntax.
