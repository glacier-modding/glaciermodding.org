---
sidebar_position: 10
title: 2D Maps (GFXF and GFX)
description: Loading, viewing, building and saving 2D maps with NavKit
---

# 2D Maps (GFXF and GFX)

The **2D map** of a mission, the one in the pause menu and on 47's map, is a Scaleform movie with a layer for each floor of the level. The game keeps it in a GFXF resource, which wraps a GFX file. NavKit can open the game's maps, draw new ones from a scene, and save them as GFXF or GFX.

:::info
The map features need **Java 8 or newer**, for FFDec, which comes with NavKit. NavKit finds Java from `JAVA_HOME` or the `PATH`.
:::

## Loading a map

* **File > Open > Gfxf** opens a `.GFXF`, `.GFX` or `.SWF` file from disk.
* **File > Open > Gfx** opens a raw `.GFX` file.
* **File > Open > Gfxf from Rpkg** opens a map straight from the game. Filter the list by typing part of the mission's name, pick a map and click **Load GFXF**. Here are Sapienza's maps:

![Load GFXF from resource package](/img/navkit/tutorials/open_gfxf_from_rpkg.jpg)

## Viewing a map

Turn on **View > Show GFXF**, and switch to **View > Orthographic Top View**. NavKit draws the map in the level, lined up with the loaded GLB, or without a GLB on the scene's map-space volumes. Here is the map of Hantu Port, with the GLB and navmesh hidden:

![A map loaded in NavKit](/img/navkit/tutorials/gfxf_loaded.jpg)

### Gfxf Settings

**Settings > Gfxf Settings** has two pages. The **View** page picks which **Map Layer** (floor) is shown, and moves the map with **Scale**, **Opacity** and **X**, **Y** and **Z Offset**. **Align to Scene** puts the map back on the GLB.

![Gfxf Settings, View page](/img/navkit/tutorials/gfxf_settings_view.jpg)

The **Map Style** page sets how the maps NavKit builds look. **Use the style of** copies the style of one of the game's maps. The **Colours** group sets each tone of the map (ground, indoor floor, stairs, walls and so on), and the **This level** group picks which tone each kind of surface is drawn in. Changing a color recolors the map NavKit built at once; the other options apply to the next map it builds.

![Gfxf Settings, Map Style page](/img/navkit/tutorials/gfxf_settings_map_style.jpg)

## Building a map

A map is built from a scene, its navmesh and its GLB. The scene needs **map-space volumes**: the boxes that say where each floor of the map is. A scene extracted from a mission has them; for your own level, add them to your scene and extract it again.

1. Load the [scene](/docs/modding/hitman/tools/navkit/tutorials/scenes), its [navmesh](/docs/modding/hitman/tools/navkit/tutorials/navmeshes) and its [GLB](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes), for example by opening your [project](/docs/modding/hitman/tools/navkit/tutorials/projects).
2. Pick a style on the Map Style page of Gfxf Settings.
3. Choose **Build > Build GFX from Scene, Navmesh and GLB**.

NavKit draws one map layer for each map-space volume, using Blender, and shows the result. Here is the map NavKit built of Hantu Port:

![A map built by NavKit](/img/navkit/tutorials/gfx_built.jpg)

If the scene has no map-space volumes, NavKit says so in the log, and builds nothing.

## Saving a map

Nothing is written when the map is built. To save it:

* **File > Save > Gfxf** packs the map into a GFXF, for use in the game, in the colors it is shown in.
* **File > Save > Gfx** saves it as a raw GFX, to look at or edit in other tools.

**File > New > Gfxf** clears the loaded map.
