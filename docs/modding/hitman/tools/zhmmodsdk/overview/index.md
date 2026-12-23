---
sidebar_position: 1
title: Overview
description: Installing ZHMModSDK, choosing mods, its menu, console and settings
---

## Installation
 1. Download `ZHMModSDK-Release.zip` from [here](/zhmmodsdk).
 2. Extract everything in it into the game's `Retail` folder, not the folder above it. By default that's
    `C:\Program Files (x86)\Steam\steamapps\common\HITMAN 3\Retail` on Steam, and
    `C:\Program Files\EpicGames\HITMAN3\Retail` on Epic.
 3. Start the game like you normally would.
 4. The first time, a window asks which mods to use. Tick the ones you want and click *OK*.

To install another mod made with the SDK, put its DLL in `Retail\mods`, then turn it on as below.

On a Steam Deck, or with Proton on Linux, see the
[extra steps](https://github.com/OrfeasZ/ZHMModSDK/blob/master/INSTALL-deck.md) that older versions of Proton need.

To uninstall it, delete `dinput8.dll` from the `Retail` folder. You can also delete the other files you extracted, and
`mods.ini`.

:::note
After a game update, ZHMModSDK may say that it *has encountered too many errors and will now unload itself*. Wait for a
new version: they usually come out within a few days.
:::

## The menu
Press the key under <kbd>Escape</kbd> (<kbd>~</kbd>, or <kbd>^</kbd> on QWERTZ keyboards) to open the menu, and again to
go back to the game. While it's open, the mouse and keyboard control the menu instead of 47.

![The menu, with the list of mods open](/img/zhmmodsdk/mods.jpg)

The bar at the top has a button for each mod that has a window, so what's in it depends on the mods you use. Below it is
the console, which shows the messages of the SDK and its mods: click its arrow to open it.

Press <kbd>F11</kbd> to hide everything the SDK draws, for example to take a screenshot, and again to show it.

### Choosing mods
Click **MODS**, tick the mods you want, and click *OK*. They load and unload right away, though some need a restart of
the game. *Rescan Mods* finds DLLs you've added to `Retail\mods` since the game started.

Only turn on what you use: some mods change how the game plays, even without a window of their own.

## Settings
The SDK keeps its settings in `Retail\mods.ini`. Close the game before you edit it. Each loaded mod has a section, and
the SDK's own settings go in the `[sdk]` section:

```ini
[sdk]
console_key = 0x29
auto_load_scene = assembly:/_pro/scenes/missions/thefacility/_scene_mission_polarbear_module_002.entity
```

| Setting | Does |
| ------- | ---- |
| `console_key` | The key that opens the menu, as a [scan code](https://learn.microsoft.com/en-us/windows/win32/inputdev/about-keyboard-input#scan-codes) (*Scan 1 Make*). `0x29` is the key under <kbd>Escape</kbd>. |
| `ui_toggle_key` | The key that hides and shows everything, as a scan code. `0x57` is <kbd>F11</kbd>. |
| `auto_load_scene` | Loads this scene when the game starts, instead of the main menu. Handy when you test the same scene again and again. Remove the line to get the menu back. |
| `game_state_logging` | `true` logs when the game changes state. |
| `scene_loading_logging` | `true` logs the stages of loading a scene, which helps to find where a broken scene stops. |
| `scaleform_logging` | `true` logs the messages of the game's menus. |
| `force_load` | `force_load = true` loads the SDK even when it doesn't recognise the game's version. Expect crashes. |

Mods keep their own settings in `Retail\mods`, in a file with the mod's name, like `freecam.ini`. They're changed from
the mod's window.

## Making your own mods
Mods are written in C++. The SDK's wiki has guides to
[make a mod](https://github.com/OrfeasZ/ZHMModSDK/wiki/Making-mods-with-the-SDK) and to
[build and debug the SDK](https://github.com/OrfeasZ/ZHMModSDK/wiki/Building-&-debugging-the-SDK), and the
[source of the included mods](https://github.com/OrfeasZ/ZHMModSDK/tree/master/Mods) makes good examples.
