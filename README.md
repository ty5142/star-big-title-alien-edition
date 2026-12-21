# Star Big Title · Alien Edition

English · [简体中文](README.zh-CN.md)

> **A community fork of [Star Big Title](https://github.com/GrakePch/star-big-title) by [GrakePch](https://github.com/GrakePch).**
> All of the original app, including the telemetry connection, arrival detection, settings and Chinese place names, is GrakePch's work. This edition changes how arrivals are shown. Please send questions about this edition to this fork's GitHub issues, not to the original author.

When you arrive somewhere new in Star Citizen, a green-screen terminal in the style of the Nostromo's computer in *Alien* (1979) types out where you are, powered by the official Telemetry API.

<p align="center">
  <img src="docs/readout.png" width="720" alt="Green terminal readout: LOCATION FIX ACQUIRED, system, planet, moon, site, jurisdiction, gravity, temperature and radiation, and a short description">
</p>

## What this edition adds

* **Terminal readout:** location chain (system, planet, moon, site), jurisdiction, live readings and a short description, typed out line by line in a retro terminal font (VT323).
* **Readings on foot:** gravity, temperature, radiation and whether the air is breathable. When you're seated, the readout shows the location, jurisdiction and description only.
* **CRT animation:** the panel powers on from a dot to a line to a picture with a flash, shows a rolling refresh band while it's up, and collapses back to a dot when it closes.
* **Sound design:** an opening chime, screen chatter while typing, a chirp at the end of each line, the Nostromo's hum underneath and a glitch-out on close. The loops play gaplessly.
* **Colour by ship manufacturer:** while you're at the controls, the screen takes your ship maker's HUD tint (Aegis, Anvil, ARGO, CNOU, Banu, Crusader, Drake, Esperia, Kruger, MISC, Origin, Aopoa, RSI and more). On foot it stays green. A switch in settings turns this off.
* **Pick your own colour:** turn the manufacturer switch off and a colour bar sets the readout's colour everywhere, on foot or seated. Every colour on the bar stays readable, and **Reset** returns to green. With the switch on, the bar is greyed out.
* **Size, position and background:** settings sliders scale and move the panel and set how see-through its background and border are, with a live preview on screen.

<p align="center">
  <img src="docs/manufacturer-colours.png" width="720" alt="The readout in each manufacturer colour">
</p>

<p align="center">
  <img src="docs/settings-en.png" width="420" alt="Settings with the Readout frame section: preview, size, left–right and top–bottom sliders">
</p>

## Quick start

1. Download the **Windows x64** EXE from **Releases** and run it. Windows may warn that the app is unsigned. Choose **More info → Run anyway**.
2. In Star Citizen, open **Options → Comms, FOIP, VR \& Head Tracking**. Set **Local Services Access** to **Local Only** and **Game Telemetry** to **Yes**.
3. Click **Game Telemetry Passphrase** to copy it, paste it into the app and click **Connect**.

Keep the game in the foreground. Windowed or borderless mode works best. Press **Ctrl + Alt + F8** to replay the current location. Use **Show on screen** in settings to place the panel without travelling. Closing settings leaves the app running in the system tray.

This edition uses its own app name and settings folder, so it can be installed alongside the original.

## Build from source

```
npm install
npm test
npm run dist      # Windows portable EXE and zip in dist/
```

## AI disclosure

This edition was made with the help of AI. The changes in this fork were produced by Claude, an AI model made by Anthropic, working from [ty5142](https://github.com/ty5142)'s directions. They include the code, the sound editing (cutting the clips, removing background hum, adjusting pitch and loudness), the location descriptions, the README text and the screenshots. ty5142 chose the sounds, colours and design, tested the app in Star Citizen, recorded the demo GIF and reviewed the changes before publishing.

This disclosure covers only this fork's changes. The original Star Big Title is GrakePch's work.

## Privacy and licensing

As in the original, telemetry stays on your PC, no flight history is saved, and the passphrase is encrypted locally and can be removed with **Forget passphrase**.

* **Code:** MIT, see [LICENSE](LICENSE). Original © GrakePch; this fork's changes © Alien Edition contributors.
* **Chinese location names:** from the Star Citizen Chinese Localization Team's [TheWanderingCitizen/SCCL](https://github.com/TheWanderingCitizen/SCCL), under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
* **Sound effects:** short 1 second excerpts from *Alien* (1979).
* **Manufacturer colours:** sampled from a community-made chart of Star Citizen HUD tints.

Independent community project. Neither RSI nor Cloud Imperium Games endorses or supports it, and neither does the original author. See [third-party notices](THIRD_PARTY_NOTICES.txt) for details.

## In action

<p align="center">
  <img src="docs/demo.gif" width="720" alt="Arriving at Levski in Nyx in a Drake ship: the amber terminal readout powers on and types out the location, jurisdiction, readings and description">
</p>

