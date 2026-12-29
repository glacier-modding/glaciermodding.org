---
sidebar_position: 2
title: Setup and Configuration
description: Installing NavKit and setting it up for the first time
---

# Setup and Configuration

This tutorial covers installing NavKit and everything it needs, setting it up the first time you run it, and finding your way around its window.

## What you need

* **NavKit**: download the latest `.msi` installer from the [NavKit download page](/navkit) and run it. NavKit checks for updates when it starts and offers to install a newer version.
* **HITMAN 3 (World of Assassination)** with [ZHMModSDK](/docs/modding/hitman/tools/zhmmodsdk/overview) installed in its `Retail` folder. See [Installation](/docs/modding/hitman/tools/navkit#installation) for the steps.
* **NavKitSDKMod**: the ZHMModSDK mod that sends the loaded scene to NavKit. Copy `NavKitSDKMod.dll` from the [NavKitSDKMod release](https://github.com/glacier-modding/NavKitSDKMod/releases) named in the NavKit release notes to the ZHMModSDK `mods` folder (for example `HITMAN 3\Retail\mods`), and enable `NavKitSDKMod` in the ZHMModSDK menu in game. Each NavKit version works with one NavKitSDKMod version: when an update needs a newer one, the NavKit updater links to its release page, and NavKit tells you when you extract a scene with an older one.
* **[Blender](https://www.blender.org/download/)**: NavKit runs Blender in the background to build scene meshes and maps.
* The latest **Visual C++ Redistributable (x64)** from [Microsoft](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist?view=msvc-140).
* **Java 8 or newer**, only for the 2D map (GFXF) features. NavKit comes with FFDec, which needs Java to read and write maps.
* Optionally, **Hitman: Absolution** and **007 First Light**, if you want to use their levels.

## The NavKit window

When NavKit starts, you see an empty viewport with the menu bar at the top and the log at the bottom.

![NavKit main window](/img/navkit/tutorials/navkit_main_window.jpg)

* The **menu bar** has File, Edit, Settings, View, Extract, Build, Tools and Help menus. A command that can't be used yet, because a file it needs isn't loaded, is greyed out.
* The **status text** at the top left shows the camera position and angles, the files that are loaded, and what is selected.
* The **log** at the bottom shows what NavKit is doing, with warnings and errors. Select text in it by dragging with the left mouse button, and copy it with Ctrl+C. View > Show Log hides it.

### Moving the camera

| Control | Action                                                             |
| --- |--------------------------------------------------------------------|
| W / S | Move forward / back                                                |
| A / D | Move left / right                                                  |
| Q / E | Move up / down                                                     |
| Right mouse button (drag) | Rotate the camera                                                  |
| Left mouse button | Select a navmesh area or AIRG waypoint, or deselect it             |
| Shift | Move faster                                                        |
| Ctrl | Move slower                                                        |
| Tab | Show or hide the status text                                       |
| Mouse wheel | Perspective view: Move forward / back. Orthographic top view: Zoom |

View > Orthographic Top View looks straight down on the level, which is the easiest way to see a whole map at once. Turning it off puts the camera back where it was.

## NavKit Settings

Open **Settings > NavKit Settings** before doing anything else.

![NavKit Settings](/img/navkit/tutorials/navkit_settings.jpg)

* **Appearance** and **Background Color**: dark mode (takes effect after a restart), and the color behind the viewport.
* **Hitman Directory**: your HITMAN 3 installation folder, such as `C:\Program Files (x86)\Steam\steamapps\common\HITMAN 3`. NavKit reads the game's resource packages (rpkg files) from here, to build scene meshes and to open files straight from the game. It is optional, but most features need it.
* **Output Directory**: where NavKit writes the files it extracts and builds.
* **Blender Executable**: the path to `blender.exe`.
* **Absolution Directory** (optional): your Hitman: Absolution installation, to open its navmeshes and AI grids and build scene meshes of its levels.
* **First Light Directory** (optional): the 007 First Light folder that holds `RetailFirstLight.exe`. NavKit reads its resource packages instead of HITMAN's while a First Light scene is loaded.
* **SMF v3 Directory** (optional): the folder of [Simple Mod Framework 3](/docs/modding/hitman/tools/simple_mod_framework) that holds `Simple Mod Framework.exe`, which mods are deployed with. Without it, NavKit looks in the Hitman Directory.
* **Show Debug logs**: adds more detail to the log.
* **Maximum Worker Threads**: how many threads NavKit uses for builds.

Click **Apply** or **OK** to save the settings. When the Hitman Directory is set, NavKit indexes the game's resource packages in the background; the commands that read from the game, such as File > Open > Navmesh from Rpkg, are available once it has finished.

## The other settings dialogs

The Settings menu has a dialog for each kind of file NavKit builds. These settings are saved with your [project](/docs/modding/hitman/tools/navkit/tutorials/projects), and each dialog has a **Reset Defaults** button.

![Settings menu](/img/navkit/tutorials/settings_menu.jpg)

| Dialog | What it controls | Tutorial |
| --- | --- | --- |
| Scene Settings | The position and size of the scene's bounding box | [Scenes](/docs/modding/hitman/tools/navkit/tutorials/scenes) |
| Recast Settings | How the navmesh is generated: agent size, climb, slope, cell size and more | [Navmeshes](/docs/modding/hitman/tools/navkit/tutorials/navmeshes) |
| Scene Mesh Settings | Which game meshes go into the scene mesh, and how it is built | [Scene Meshes](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes) |
| Airg Settings | The spacing and offset of the AIRG grid | [AI Reasoning Grids](/docs/modding/hitman/tools/navkit/tutorials/airgs) |
| Gfxf Settings | Which map layer is shown, where the map sits, and how built maps look | [2D Maps](/docs/modding/hitman/tools/navkit/tutorials/maps) |
| Crmd Settings | Which crowd maps are shown, and how they are built | [Crowd Maps](/docs/modding/hitman/tools/navkit/tutorials/crowd_maps) |
| Scda Settings | Which scatter boxes get scatter data, and how it is spread | [Scatter Data](/docs/modding/hitman/tools/navkit/tutorials/scatter_data) |

## Help

**Help > Help Contents** opens NavKit's help file, which describes every menu command and what it needs before you can use it. **Help > About** shows the version you have.
