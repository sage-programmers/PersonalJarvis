# Sage Assistant

**Your personal AI companion for Windows — by Sage Programmers.**
Midnight navy, electric blue and Aztec gold, with an animated orb you can talk to.

Sage Assistant is a modified distribution of the open-source
[Personal Jarvis](https://github.com/PersonalJarvis/PersonalJarvis) project
(Apache-2.0). See `NOTICE` for attribution.

## Install (Windows 10/11, x64)

1. Open **Releases** and download `PersonalJarvis-Setup-x64.exe` (the file name is
   kept because the in-app updater depends on it).
2. Run it. It installs for your user only — no administrator rights needed.
3. The installer is **not code-signed yet**, so Windows SmartScreen may warn you:
   choose **More info → Run anyway**.
4. Sage starts with Windows and lives in the tray. Your settings and memory are
   stored in `%LOCALAPPDATA%\Jarvis` and survive uninstalling.

## Talk to Sage

| Way | How |
|---|---|
| Wake phrase | Say **"Hey Sage Assistant"** (set it in onboarding / Settings; preset in `install/sage/jarvis.sage.toml.example`) |
| Keyboard | `Ctrl+Alt+S` starts a conversation, `Ctrl+Alt+X` ends it |
| Click | Click the orb |

Conversations stay open between questions. Sage answers aloud and can operate
your computer through the tools listed in the app.

## Online and offline

Pick your AI and voice providers in Settings. Cloud providers give the best
answers; local speech (faster-whisper) and a local model work without internet
but are limited by your hardware. Anything needing the web (search, email,
weather) is unavailable offline.

## Building from source

```
git clone https://github.com/sage-programmers/PersonalJarvis
cd PersonalJarvis
python -m venv .venv && .\.venv\Scripts\Activate.ps1
pip install -e .[full]
jarvis
```

Release build: **Actions → "Sage Windows release" → Run workflow** (builds the
frontend, freezes the app, wraps it with Inno Setup, publishes the installer and
the checksum file the updater verifies).

## What Sage changes from upstream

- Sage theme (navy / electric blue / gold) and the Sage orb
- Product name, installer identity and **update channel** point at this repository
- Persona + wake-phrase preset
- Windows-only release workflow

## Known limits

- The installer is unsigned until signing secrets are configured.
- The wake phrase's detection quality depends on your microphone; hotkey and orb
  click always work.
- macOS and Linux builds from upstream are not part of Sage releases.
