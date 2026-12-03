---
sidebar_position: 3
title: Platforms
---

The dependency list targets Windows. Linux has a separate voice output path. The source has no macOS-specific setup path.

| Platform | Voice output | Setup limits |
| --- | --- | --- |
| Windows | pyttsx3 | `pywin32`, `pypiwin32`, and `comtypes` target Windows. See the [installation procedure](installation.md). |
| Linux | Piper and `aplay` | Use a separate dependency list for Linux. Read the [voice safety notice](configuration.md#linux-voice-output) before use. |
| macOS | pyttsx3 | Use a separate dependency list for macOS. The project does not define a tested macOS setup. |

## Linux

1. In a local copy of the dependency list, remove `pywin32`, `pypiwin32`, and `comtypes`.
2. If PyAudio needs a native build, install the PortAudio development package for your distribution.
3. Install the packages from that local list.
4. Download a [Piper binary for your architecture](https://github.com/rhasspy/piper/releases/tag/v1.2.0).
5. Extract its files so that `./piper/piper` is executable from the repository root.
6. Install the ALSA utilities package that provides `aplay`.

These are prerequisites, not a verified end-to-end Linux installation. PyAutoGUI also needs a desktop session that it can capture. For more setup options, see [PyAudio](https://people.csail.mit.edu/hubert/pyaudio/) and [PyAutoGUI installation](https://pyautogui.readthedocs.io/en/latest/install.html).

## macOS

Use a local dependency list without the three Windows packages. If `pyaudio` must build from source, install PortAudio first. Before use, make sure that the app has microphone and screen capture permissions. The project does not supply a different voice backend for macOS.

## System commands and porting

The system handler uses Windows `shutdown` arguments, `os.startfile`, and `C:\Music`. Do not test these commands on a different platform. A port needs explicit platform checks and separate implementations. See [system control](../using-mypa/features/desktop-tools.md#system-control).
