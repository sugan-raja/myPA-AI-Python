---
sidebar_position: 2
title: Desktop tools
---

These commands save notes and screenshots or use system functions. System control can affect your Windows session.

## Reminders

A reminder is a text note. The app does not set an alarm or give a reminder at a specified time.

### Add a note

1. Speak `reminder` or `create a reminder list`.
2. When the app asks `What is the reminder?`, speak the note.

The handler appends a newline and the follow-up text to `data.txt`. The first phrase only selects the handler. For example, `reminder buy eggs` does not save `buy eggs` unless you repeat it after the prompt.

### Read notes

After you save a note, speak `do you know anything` or `remember`. The app reads the full file. `remember buy eggs` reads the file too. If the file does not exist, the app can stop with `FileNotFoundError`.

The app has no command to clear or edit notes. The [privacy page](../../privacy.mdx#local-files-and-secrets) explains how the file stores data.

## Screenshots

The app captures the screen with `pyautogui.screenshot()`. When you say `screenshot`, the handler creates the destination directory with `os.makedirs(..., exist_ok=True)` if necessary.

The app saves `ss.png` in `SCREENSHOT_DIR` or `~/screenshots` if the variable is absent. A new capture replaces the previous `ss.png`. On success, the app says `Done!`. Check the image for private data before you share it.

## System information

The app gives CPU use and battery level as percentages. A request for either value causes both checks. The handler uses `psutil.cpu_percent()` and `psutil.sensors_battery()`.

:::caution
If `psutil` returns `None` for the battery, the app can stop after it gives the CPU value. Avoid this command on a computer that does not report a battery.
:::

## System control

The system handler runs Windows commands without confirmation. Do not speak these phrases to test recognition. A phrase can select the handler even if the keyword is part of a longer sentence.

| Phrase | Operation in the code | Effect or limit |
| --- | --- | --- |
| `shut down` | `shutdown /s /t 1` | Requests shutdown. |
| `restart` | `shutdown /r /t 1` | Requests restart. |
| `logout` | `shutdown -1` | Intended to sign out. The [Windows shutdown command](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/shutdown) uses `/l` to sign out. |
| `play songs` | `os.startfile(os.path.join(songs_dir, songs[1]))` | Opens the second entry that `os.listdir` returns for `C:\Music`. |

The handler does not sort the music list or check its length. It returns `EXIT` after `os.startfile`, but the dispatcher ignores that value. There is no hibernate branch.
