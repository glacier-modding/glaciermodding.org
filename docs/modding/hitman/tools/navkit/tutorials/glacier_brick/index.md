---
sidebar_position: 13
title: Exporting a Glacier Brick
description: Exporting a NavKit scene as a Glacier brick for Simple Mod Framework
---

# Exporting a Glacier Brick

**File > Export > Scene as Glacier Brick** writes the loaded scene as a QuickEntity brick (`.entity.json`) for [Simple Mod Framework](https://github.com/atampy25/simple-mod-framework), with the navmesh, AIRG, crowd maps and voxel spaces that are loaded. Use it to rebuild a level from its scene in your own mod, or to play a scene on its own in HITMAN 3.

## What's in the brick

* The scene's **rooms**, with each mesh as an entity of its geometry template, in its room.
* Its **gates**, **AI area worlds and areas**, **volume boxes and spheres**, **pathfinding boxes and seed points**, **crowds**, **voxel spaces**, and **scatter boxes** with their materials.
* A **pathfinder configuration** for the loaded navmesh, and an **AI reasoning grid** for the loaded AIRG.
* For a HITMAN 3 scene, everything to play it on its own: the game's essential bricks, 47 at the scene's first seed point, the physics world, a clear sky with sunlight, and fill lights in each room.

## Requirements

* A HITMAN 3 or 007 First Light scene extracted with **NavKitSDKMod v1.4.0 or later**. The brick places each of the scene's meshes as an entity of the same template the game made it from, such as a chair's prop template. NavKitSDKMod v1.4.0 and later records that template for each mesh when it extracts the scene; earlier versions don't, so a scene extracted with them gives a brick with no meshes, and you need to extract it again. A few meshes have no template NavKitSDKMod can find, such as the parked vehicles in 007 First Light. Those are left out too, and the log says how many.
* Load the navmesh and AIRG you want in the brick. With a GLB loaded, NavKit also builds the SCDAs of the scene's NavKit scatter boxes.

## Exporting

1. Load the scene, navmesh and AIRG, for example by opening your [project](/docs/modding/hitman/tools/navkit/tutorials/projects).
2. Make an empty folder named after your brick, such as `brick`.
3. Choose **File > Export > Scene as Glacier Brick** and select the folder.

![File > Export menu](/img/navkit/tutorials/file_export_menu.jpg)

NavKit writes the brick and its files, and the log says what it wrote and how to play it:

![The log after exporting a brick](/img/navkit/tutorials/brick_exported_log.jpg)

The folder now has:

```
brick.entity.json                       the brick
scene_brick.entity.json                 a scene that loads the brick
00EF23669E24D8F7.NAVP                   the navmesh, named by its hash
00EF23669E24D8F7.NAVP.meta.json
00EF23669E24D8F7.NAVP.metadata.json
0039DBC4306B5649.AIRG                   the AIRG, named by its hash
0039DBC4306B5649.AIRG.meta.json
0039DBC4306B5649.AIRG.metadata.json
```

The navmesh, AIRG, crowd maps and voxel spaces each come with the `.meta.json` and `.metadata.json` files that Simple Mod Framework reads. The brick's entities point at them by their paths, under `[assembly:/_pro/scenes/navkit/<brick>/]`.

## Using the brick in a mod

Copy the folder's files into a content chunk folder of your Simple Mod Framework mod, then add the brick to a scene, as with any other brick. See [Creating a New Mission](/docs/modding/hitman/guides/customcampaigns/scene_new) for how scenes and bricks fit together.

## Playing the brick on its own

A HITMAN 3 brick can be played without a mission:

1. Copy the folder's files into the content chunk folder of the partition of the mission the scene came from, which has the meshes' templates. For a mission in `super` (`chunk0`), such as The Facility, use `base` (`chunk1`) instead, as the brick's sky is in base.
2. Add `[assembly:/_pro/scenes/navkit/<brick>/scene_<brick>.entity].entitytemplate` to the mod's `packagedefinition` in that partition.
3. Deploy the mod, and load `assembly:/_pro/scenes/navkit/<brick>/scene_<brick>.entity`, for example with ZHMModSDK's `auto_load_scene` setting in `mods.ini`.

The brick has its own 47 and essentials, so use it in place of a scenario, not beside one.

:::tip
HITMAN 3 only shows a room through a gate that names it, and hides what is in rooms that no gate leads to. Scenes extracted with NavKitSDKMod v1.6.0 or later record each gate's rooms. For older scenes, NavKit works out the rooms on each side of each gate, and the log says how many it couldn't tell. If rooms disappear in game, extract the scene again with a newer NavKitSDKMod. The scene doesn't record a crowd's actors, so add actors to each crowd in the brick.
:::

## 007 First Light scenes

A brick of a 007 First Light scene names its factories, blueprints and resources by their First Light hashes. It leaves out the AIRG, the crowds and their crowd maps, the voxel spaces and the SCDAs, which First Light doesn't have or NavKit doesn't build for it. To play a First Light scene in HITMAN 3, export it as a [HITMAN 3 mod](/docs/modding/hitman/tools/navkit/tutorials/hitman3_mod) instead.
