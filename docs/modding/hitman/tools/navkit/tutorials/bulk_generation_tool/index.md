---
sidebar_position: 15
title: Bulk Generation Tool
description: Generating NavKit files for many vanilla missions at once with the NavKit Bulk Generation Tool
---

# Bulk Generation Tool

The **NavKit Bulk Generation Tool** generates NAVP, AIRG, CRMD, GFXF, SCDA and VOXL files for a queue of missions without any manual steps. For each mission it starts HITMAN 3, loads the mission, extracts the scene, closes the game, and builds and saves the files, as you would do by hand in NavKit. When the queue is finished it can deploy the files with Simple Mod Framework (SMF) and check that the game will load them.

The tool is installed with NavKit. Open it from the Start menu (**NavKit Bulk Generation Tool**), or from NavKit with **Tools > Open Bulk Generation Tool**.

![NavKit Bulk Generation Tool](/img/navkit/tutorials/bulk_main_window.jpg)

## Before you start

The tool uses the Hitman and Blender paths from NavKit's settings, and the same game mod as scene extraction:

* Set the paths in NavKit, or in the tool with **Settings > NavKit Settings**. See [Setup and Configuration](/docs/modding/hitman/tools/navkit/tutorials/setup_and_config).
* Install ZHMModSDK with NavKitSDKMod, as for [extracting a scene](/docs/modding/hitman/tools/navkit/tutorials/extracting_scenes).
* GFXF maps also need Java, which FFDec runs on.

While the queue runs, the tool launches and closes HITMAN 3 itself, so don't play the game or run a second copy of the tool at the same time.

## Choosing where the files go

Open **Settings > Bulk Tool Settings**.

![Settings menu](/img/navkit/tutorials/bulk_settings_menu.jpg)

![Bulk Tool Settings](/img/navkit/tutorials/bulk_tool_settings.jpg)

* **Game files output directory**: where the generated files are written, as `<directory>\<chunk>\<mission>\<hash>.<type>`, under the official resource hashes. That is the layout SMF expects in a mod's `content` folder, so pointing it at `...\Simple Mod Framework\Mods\<your mod>\content` lets the tool deploy the files for you. Before a mission starts, its old folders are removed, and a mission that fails is left with none, so it keeps its official files.
* **Source files directory**: where the scene, geometry, map, Blender file, project and brick of each mission are kept when you ask for them (see below). It defaults to a `navkit-source` folder beside the game files output directory, and can't be inside it.
* **Deploy with SMF v3** and **SMF v3 folder**: write the files for a Simple Mod Framework v3 mod instead. The output directory must then be a content folder listed in the mod's `manifest.json` in `<SMF v3 folder>\Mods\<mod>`, and the chunk folders are named after the game's partitions (such as `super` or `sheep`).

## Choosing the file types

Tick the **File types** to generate at the top of the window:

* **NAVP**, **AIRG**: the [navmesh](/docs/modding/hitman/tools/navkit/tutorials/navmeshes) and [AI reasoning grid](/docs/modding/hitman/tools/navkit/tutorials/airgs).
* **CRMD**: a [crowd map](/docs/modding/hitman/tools/navkit/tutorials/crowd_maps) for each of the scene's crowds, written over the official crowd map it matches.
* **GFXF**: the mission's [2D map](/docs/modding/hitman/tools/navkit/tutorials/maps), in the style of the official one, replacing the scene's own map. A scene without a map gets none, and if rendering fails, the mission keeps its official map.
* **SCDA**: the [scatter data](/docs/modding/hitman/tools/navkit/tutorials/scatter_data) of the scene's scatter containers, and of NavKit scatter boxes that a deployed mod adds. It is off by default.
* **VOXL**: the [voxel space](/docs/modding/hitman/tools/navkit/tutorials/voxel_spaces) of each of the scene's voxel space boxes, written over the official VOXL. A scene without voxel spaces gets none.
* **Brick**: writes the scene as a [Glacier brick](/docs/modding/hitman/tools/navkit/tutorials/glacier_brick) (`.entity.json`) to the source files directory, with its entities using the mission's generated files.

Two more options on the right:

* **Keep .nav.json, .glb, .gfx and .blend source files** saves each mission's scene, geometry, map and Blender file to `<source files directory>\<mission>`. Building the `.blend` adds a second Blender run per mission.
* **Save a project for each mission** also saves `<mission>.nvproj.json` there, a NavKit [project](/docs/modding/hitman/tools/navkit/tutorials/projects) that opens the mission's scene, geometry and generated files. It keeps the source files too.

## Building the queue

The first time the tool opens, it scans the game's RPKG files for every mission scene that uses a NAVP or AIRG, and lists them in the **Mission Selector** by scene path, such as `assembly:/_pro/scenes/missions/coastaltown/mission01.entity`. It saves the list beside the tool and loads it after that.

The scan finds a mission by the official names of its NAVP and AIRG, so it lists the game's own missions but not new missions that a mod adds. The game is extracted as it runs, though, so a mission that a deployed mod changes is generated with the mod's changes, including any NavKit scatter boxes it adds. Press **Scan RPKG files for missions** to scan again, for example after a game update.

* Select missions (Ctrl and Shift click to pick several) and press **Add to Queue >**, or double-click a mission.
* **Remove from Queue \<** takes the selected missions out again.
* **Move Up** and **Move Down** change the order of the selected queued missions.
* **Select All** and **Deselect All** act on the list you last clicked.

In the screenshot at the top, Sapienza's `mission01` and Bangkok's `scene_zika` are queued.

## Running the queue

Press **Start**. For each mission in the queue, the tool:

1. Takes it off the queue and sets `auto_load_scene` in HITMAN's `Retail\mods.ini` to its scene, putting your own setting back afterwards.
2. Launches HITMAN 3, waits until that mission is running, and makes sure the game loaded that mission and not another scene.
3. Extracts the scene and closes the game.
4. Builds the GLB with Blender, then the NAVP, AIRG and a CRMD for each crowd, and the other file types you ticked, and saves them.

If launching or extracting fails, the mission is tried once more in a new game. The progress bar and the line under it show how far along the queue is.

**Pause** stops after the mission in progress, and **Start** continues the queue. Closing the window while a mission or a scan is running will prompt for confirmation.

A variant scene, such as an escalation, uses its base mission's NAVP, AIRG and crowd maps, so the tool leaves those files to the base mission and only writes the variant's own. A scene without a pathfinding include box is built over its own geometry.

## Deploying with SMF

When the queue is finished and the game files output directory is an SMF mod's `content` folder, the tool deploys and checks the files:

1. If the mod isn't enabled in SMF, it enables it, as SMF's Mod Manager does, by adding it last in the load order in `Simple Mod Framework\config.json`.
2. It closes HITMAN and runs SMF's `Deploy.exe`, which deploys every enabled mod. With **Deploy with SMF v3**, it adds the mod last in SMF v3's deploy order and runs its `deploy` command instead.
3. It reads the deployed RPKG files and checks that the game will load each generated file. A mission whose file was replaced, for example by a mod later in SMF's load order, fails.

Pausing doesn't deploy. The files of every mission since the last deploy are deployed when the queue is finished. When the directory isn't an SMF mod's `content` folder, the files are only written.

## Reading the log

The **Log level** sets how much the log shows:

* **Basic** lists the operations for each mission and their results.
* **Full** adds everything NavKit normally logs.
* **Debug** adds NavKit's debug messages, and slows the run down.

Warnings (orange) mean a mission was written with something left out, and errors (red) mean it failed. The log is also saved to `NavKitBulkGeneration.log` beside the tool, with every step at any log level. Each run works in `%TEMP%\NavKitBulkGeneration\run-<number>`: a mission's work folder is deleted when it succeeds and kept when it fails, and the log names it.

The output directories, file types, options and log level are saved in `NavKitBulkGeneration.ini` beside the tool.

## Filling in downloaded mods

**Tools > Fill Downloaded Mods** is for HITMAN 3 mods of 007 First Light and Hitman: Absolution levels made with NavKit. Those mods are shared without the levels' models, textures and collision, and this fills them in from your own copy of the game.

![Tools menu](/img/navkit/tutorials/bulk_tools_menu.jpg)

![Fill Downloaded Mods](/img/navkit/tutorials/bulk_fill_downloaded_mods.jpg)

Press **Add Scenes...** and choose the NavKit scene (`.nav.json`) that came with each mod. The tool asks for the mod's folder for each scene that isn't in one. Then press **Start**.

**Tools > Open NavKit** starts NavKit.

## Running it from the command line

The tool can also run unattended:

```
NavKitBulkGenerationTool.exe --output <game files folder> [--source-output <source files folder>] --queue <scene path or part of one>... [--keep-scene-files] [--save-projects] --start --close-when-done
```

Missions are queued in the order of the `--queue` arguments. A whole scene path queues just that scene, and part of one queues every scene whose path contains it. `--fill-mod <scene .nav.json> <mod folder>` fills in a downloaded mod instead.

The tool's **Help > Help Contents** describes each step in more detail.
