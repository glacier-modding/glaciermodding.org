---
sidebar_position: 3
title: Extracting a Scene
description: Extracting a scene from HITMAN 3, 007 First Light or Hitman Absolution with NavKit
---

# Extracting a Scene

Most of what NavKit builds starts from a **scene**: a `.nav.json` file with the meshes, rooms, gates, lights, pathfinding volumes, crowds and other entities of a level. NavKit gets the scene from the running game, through NavKitSDKMod.

## Before you start

1. Follow [Setup and Configuration](/docs/modding/hitman/tools/navkit/tutorials/setup_and_config): set the Hitman Directory, Output Directory and Blender Executable in NavKit Settings.
2. Make sure ZHMModSDK and the NavKitSDKMod version that your NavKit needs are installed in the game, and that NavKitSDKMod is enabled in the ZHMModSDK menu.
3. Start the game and load the mission or scene you want. For your own map, load your scene, for example with ZHMModSDK's `auto_load_scene` setting in `mods.ini`.

## The Extract menu

![Extract menu](/img/navkit/tutorials/extract_menu.jpg)

* **Extract Scene from game** connects to the game, extracts the scene, saves it as `output.nav.json` in the output folder, and loads it into NavKit.
* **Extract Scene from game and build GLB** does the same, then builds the [scene mesh](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes) of it.
* **Extract Scene, build navp and airg** goes on to build the [navmesh](/docs/modding/hitman/tools/navkit/tutorials/navmeshes) and [AIRG](/docs/modding/hitman/tools/navkit/tutorials/airgs) too, in one step. This is the quickest way to get everything a new map needs.
* **Extract whole Mission from Hitman: Absolution**: see [below](#hitman-absolution).

## Extracting from HITMAN 3

1. With the mission loaded in game, choose **Extract > Extract Scene from game** in NavKit.
2. NavKit connects to NavKitSDKMod and shows its progress in the log. The game keeps running while NavKit works.
3. When it's done, the scene is loaded and shown in the viewport, and the log says how many meshes and other entities it has.

If the game has an older NavKitSDKMod than NavKit needs, NavKit tells you which version to install:

![NavKitSDKMod update needed](/img/navkit/tutorials/navkitsdkmod_update_needed.jpg)

Install the version it names from the [NavKitSDKMod releases](https://github.com/glacier-modding/NavKitSDKMod/releases), restart the game and extract again. Some features need a scene extracted with a recent NavKitSDKMod, for example [Glacier brick export](/docs/modding/hitman/tools/navkit/tutorials/glacier_brick), which needs v1.4.0 or later.

:::tip
The extracted scene is always written to `output.nav.json` in the output folder, and the next extraction overwrites it. Use **File > Save > Scene** to keep a copy under its own name, or save it in a [project](/docs/modding/hitman/tools/navkit/tutorials/projects).
:::

## 007 First Light

Extraction works the same way in 007 First Light, with the First Light build of NavKitSDKMod installed in its mod SDK. Set the First Light Directory in NavKit Settings, so that NavKit reads First Light's resource packages to build the scene mesh. A First Light scene can be exported as a [HITMAN 3 mod](/docs/modding/hitman/tools/navkit/tutorials/hitman3_mod).

## Hitman: Absolution

Extraction also works in Hitman: Absolution, with the Absolution build of NavKitSDKMod installed. Set the Absolution Directory in NavKit Settings.

Absolution loads a mission in sections, one after another as 47 gets to them, so **Extract Scene from game** gets only the sections that are loaded right now. To get the whole mission, start it in game and use **Extract > Extract whole Mission from Hitman: Absolution**. NavKit starts the mission at one checkpoint after another, waits until each has loaded, extracts it, and puts the parts together into one scene. This takes about half a minute for each checkpoint, and the game restarts the mission while it runs.

An Absolution scene has the level's geometry, rooms, gates, lights and crowds, and its pathfinding boxes with NavKitSDKMod v1.10.0 or later. Build its scene mesh and navmesh, then export it as a [HITMAN 3 mod](/docs/modding/hitman/tools/navkit/tutorials/hitman3_mod).

## Next steps

* Look around the scene in the viewport: see [Scenes](/docs/modding/hitman/tools/navkit/tutorials/scenes).
* Build its [scene mesh](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes), then its [navmesh](/docs/modding/hitman/tools/navkit/tutorials/navmeshes) and [AIRG](/docs/modding/hitman/tools/navkit/tutorials/airgs).
* For how to use the files in a custom mission, see [Using NavKit](/docs/modding/hitman/guides/customcampaigns/using_navkit).
