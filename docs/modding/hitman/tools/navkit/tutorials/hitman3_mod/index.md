---
sidebar_position: 14
title: Exporting a HITMAN 3 Mod
description: Exporting a 007 First Light or Hitman Absolution scene as a HITMAN 3 mod with NavKit
---

# Exporting a HITMAN 3 Mod

**File > Export > Scene as HITMAN 3 Mod** turns a level from **007 First Light** or **Hitman: Absolution** into a [Simple Mod Framework](/docs/modding/hitman/tools/simple_mod_framework) mod that HITMAN 3 can play. NavKit converts the level's meshes, materials, textures and collision to HITMAN 3's formats, writes the navmesh as a HITMAN 3 NAVP, and builds a brick and a scene that loads it. It can then deploy the mod and start the level in HITMAN 3 for you.

![File > Export menu](/img/navkit/tutorials/file_export_menu.jpg)

The two commands under **File > Export** for this are only available while a First Light or Absolution scene is loaded.

## Requirements

* A **007 First Light** scene extracted with NavKitSDKMod v1.4.0 or later (v1.5.0 or later for the ground), or a **Hitman: Absolution** scene extracted with v1.7.0 or later (v1.9.0 or later for crowds). See [Extracting a Scene](/docs/modding/hitman/tools/navkit/tutorials/extracting_scenes).
* A loaded [navmesh](/docs/modding/hitman/tools/navkit/tutorials/navmeshes), usually built from the scene and its [GLB](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes).
* The **First Light Directory** or **Absolution Directory**, and the **Blender Executable**, set in NavKit Settings.
* To deploy and play the mod: Simple Mod Framework 3, and NavKitSDKMod installed in the Steam version of HITMAN 3 in the Hitman Directory setting. If Simple Mod Framework isn't in the HITMAN 3 folder, set **SMF v3 Directory** in NavKit Settings to its folder. For an Absolution level with crowds, Miami must be installed, as the crowd's people come from it.

## Exporting

1. Extract the level from the game. For Absolution, use **Extract > Extract whole Mission from Hitman: Absolution** to get every part of the mission.
2. Build the GLB with **Build > Build GLB from Scene**, then the navmesh with **Build > Build Navmesh from GLB and Scene**.
3. Choose **File > Export > Scene as HITMAN 3 Mod** and type a name for the mod.
4. NavKit writes the mod to the `Mods` folder of Simple Mod Framework 3, as `NavKit.KNT<Name>` for First Light or `NavKit.HMA<Name>` for Absolution. It uses the **SMF v3 Directory** of NavKit Settings, or else the one it finds in the Hitman Directory. Without either, it asks for a folder instead. The log shows its progress: converting every mesh in Blender takes a while for a large level.
5. When it's done, NavKit asks whether to deploy the mod and start its scene. If you say yes, it enables the mod in Simple Mod Framework, deploys all your enabled mods, sets ZHMModSDK's `auto_load_scene` to the mod's scene, starts HITMAN 3 through Steam, and puts `auto_load_scene` back once the level is running. Deploying closes HITMAN 3 if it is running.

The mod stays enabled afterwards. To remove it, disable it in Simple Mod Framework and click *Apply Mods*.

## What's in the mod

The mod's `content/base` folder holds:

* The converted PRIMs, with their materials and textures (at most 1024 pixels to a side). Materials that can't be converted are plain grey.
* Collision for the meshes that have it.
* For First Light, the ground: First Light's terrain cut into tiles 256 metres to a side, each a PRIM with a painted texture and collision.
* The navmesh as a HITMAN 3 NAVP.
* A HITMAN 3 brick and the scene that loads it, as [Exporting a Glacier Brick](/docs/modding/hitman/tools/navkit/tutorials/glacier_brick) writes, with the level's visible lamps and spotlights.
* For Absolution, the level's crowds, with crowd maps built from the navmesh, filled with HITMAN 3's people from Miami.

Some things are left out: First Light's scatters, crowds and voxel spaces; glows, light beams and fog planes; meshes that move with bones, such as cloth; and meshes that couldn't be converted.

## Sharing a mod without the game's files

A mod made this way holds files from the game the level came from. To share it without them:

1. Release the mod without its `.PRIM`, `.MATI`, `.TEXT`, `.TEXD` and `.ALOC` files and their `.metadata.json` files, and with the NavKit scene it was made from.
2. Each player opens that scene in NavKit, chooses **File > Export > HITMAN 3 Mod Resources for Scene**, and picks the mod's folder. NavKit extracts and converts the files from the player's own copy of the game, and puts them in the mod's `content/base` folder (`content/chunk1` for a mod of Simple Mod Framework 2). Files that are already there are kept.

The Bulk Generation Tool's **Tools > Fill Downloaded Mods** does the same for several mods at once.
