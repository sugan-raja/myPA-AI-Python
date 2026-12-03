---
sidebar_position: 7
title: Tests
---

Taskmate AI uses `pytest` for its Python tests. All tests are in `tests/test_handlers.py`. Despite the filename, they check command handlers, command routing, and the Ollama fallback.

## Test scope

A mock stands in for a real function or service. The suite uses mocks to supply inputs, check calls, and avoid actions such as sending email.

- **Command handlers:** These tests call a handler directly and check what it says or does. For example, the weather tests check spoken replies for current conditions, a missing city, and a service error. They supply the city and service responses without using the microphone or network.
- **Command routing:** `TestDispatch` passes text to `main.dispatch` and replaces handlers with mocks. For example, `weather today` must select the weather handler without running it. The tests also check that phrases such as `i am done` select the exit function.
- **Ollama fallback:** `test_ollama_fallback` passes text that matches no command. It checks that the dispatcher calls the mocked Ollama function once and passes its reply to the speech function. The separate `test_unknown_query_no_crash` checks that unmatched text selects no handler. It does not check the fallback reply.

## Run the tests

Run the suite from the repository root. Tests that import the listener still need PyAudio, Vosk, and the Vosk model. Install `pytest` separately because `requirements.txt` does not list it.

1. Set up Python, PyAudio, Vosk, and the Vosk model as in [installation](../getting-started/installation.md).
2. Install pytest in the same environment.

   ```text
   python -m pip install pytest
   ```

3. Run the suite.

   ```text
   pytest tests/
   ```

## Known test failures and gaps

The suite does not test the full path from microphone input to spoken output. It does not verify a connection to a real Ollama service.

- `TestSystem.test_shutdown` expects `shutdown /r /t 1`. The handler passes `shutdown /s /t 1`. The test mocks `os.system`.
- The direct voice tests inject `voice_mod.voices` and patch `voice_change`. They can pass without checking the real function.
- The follow-up voice test patches `handlers.voice.engine`, which the module does not define. That patch can fail before the handler runs.
- The Pages workflow builds only the site. No repository workflow runs the Python suite.
