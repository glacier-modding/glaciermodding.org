---
sidebar_position: 9
title: Crowd Maps (CRMD)
description: Loading, viewing, building and saving crowd maps with NavKit
---

# Crowd Maps (CRMD)

A **crowd map** (CRMD) is the grid a crowd walks on: which cells are walkable, which group each cell is in, and which way the crowd flows through it, for example when it panics and runs for the exits. Each crowd in a scene has its own CRMD.

## Loading crowd maps

* **File > Open > Crmd** opens one or more `.CRMD` files from disk, adding them to those already loaded.
* **File > Open > Crmd from Rpkg** opens them straight from the game. Filter the list by typing part of the mission's name, pick one or more (Ctrl or Shift click to pick several) and click **Open Crmds**. Here is the crowd of Sapienza (`coastaltown`):

![Load Crmd from resource package](/img/navkit/tutorials/open_crmd_from_rpkg.jpg)

## Viewing crowd maps

Turn on **View > Show Crmd**. The status text shows how many crowd maps are loaded and shown.

![A crowd map loaded from the game](/img/navkit/tutorials/crmd_loaded.jpg)

The crowd map is easiest to see from above, with **View > Orthographic Top View**:

![A crowd map from above](/img/navkit/tutorials/crmd_top_view.jpg)

The colors show the crowd map's layers:

* **Blue cells** are the map grid: brighter blue for points on the navigation grid, darker blue for points that aren't.
* **Green cells** are walkable. Red cells are restricted, pink cells are teleport entrances and exits, and amber cells have other flags.
* **Inset squares** show which crowd group each cell is in. The colors repeat, so they tell neighbouring groups apart but aren't unique labels.
* **Arrows** show the directions of the crowd's flows, one color for each flow channel. They are only drawn on walkable cells.

### Crmd Settings

**Settings > Crmd Settings** lists every loaded crowd map, with a check box to show or hide each one, so you can show several at once. **Snap Navp heights to GLB**, on by default, snaps the heights of built crowd maps to the GLB; turned off, the heights come from the navmesh and no GLB is needed.

## Building crowd maps

1. Load a [scene](/docs/modding/hitman/tools/navkit/tutorials/scenes) that has a crowd, with its [navmesh](/docs/modding/hitman/tools/navkit/tutorials/navmeshes) and, with Snap Navp heights to GLB on, its [GLB](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes).
2. Choose **Build > Build All Crmds from Scene, Navmesh and GLB**.

NavKit builds a crowd map for each of the scene's crowds, replacing earlier builds of the same crowd. It takes the walkable cells from the navmesh, and the crowd's volumes, exits and groups from the scene.

## Saving crowd maps

Select the crowd map to save in the View menu, then choose **File > Save > Crmd**. **File > New > Crmd** clears all loaded crowd maps.
