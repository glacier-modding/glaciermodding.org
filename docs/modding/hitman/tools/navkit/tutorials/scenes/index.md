---
sidebar_position: 5
title: Scenes
description: Loading, viewing and saving NavKit scene files
---

# Scenes

A NavKit **scene** (`.nav.json`) is what NavKit extracts from the game: the level's meshes with their transforms, and its rooms, gates, lights, pathfinding boxes and seed points, crowds, voxel spaces, scatter boxes and map-space volumes. NavKit uses it as the input to most builds. A scene doesn't hold any geometry itself; for that, build a [scene mesh](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes) from it.

## Getting a scene

* **Extract it from the game**: see [Extracting a Scene](/docs/modding/hitman/tools/navkit/tutorials/extracting_scenes).
* **Open a saved scene**: choose **File > Open > Scene** and pick a `.nav.json` file. The log lists what NavKit found in it: meshes, pathfinding boxes, seed points, lights, crowds and so on.

![File > Open menu](/img/navkit/tutorials/file_open_menu.jpg)

## Viewing a scene

On its own, a scene shows the scene's bounding box (cyan) and its pathfinding boxes. Exclusion boxes, the parts of the level that the navmesh build leaves out, are drawn in red. Here is Hantu Port's scene in the orthographic top view:

![A scene loaded in NavKit](/img/navkit/tutorials/scene_loaded.jpg)

The **View > Scene** submenu shows or hides the bounding box, the axes and the GLB:

![View > Scene menu](/img/navkit/tutorials/view_scene_menu.jpg)

The **View > Navmesh** submenu has the options for the scene's pathfinding boxes and seed points: **Show Exclusion Boxes**, **Show Planner Excluded Bridge Boxes** and **Show Seed Points**.

With a GLB loaded, **View > Material Preview** lights the scene mesh with one fixed light, and **View > Rendered** lights it with the scene's own lights, as the game does. **View > Cast Shadows** turns the shadows of the Rendered view on and off. Glass is see-through in both views.

## Scene Settings

**Settings > Scene Settings** moves and resizes the scene's bounding box. The bounding box sets the area that is used when building, so make it smaller to build only part of a level. **Reset Defaults** puts it back around the whole scene.

![Scene Settings](/img/navkit/tutorials/scene_settings.jpg)

## Saving a scene

Choose **File > Save > Scene** to save the loaded scene to a `.nav.json` file. Do this after extracting, since the next extraction overwrites `output.nav.json`.

**File > New > Scene** clears the loaded scene.

## Editing a scene

To change what's in a scene, such as the pathfinding boxes, seed points or map-space volumes, edit your level in the game's entity files (for example with GlacierKit or the ZHMModSDK editor), then extract the scene again. The pathfinding boxes and seed points that shape the navmesh are described in [Navmeshes](/docs/modding/hitman/tools/navkit/tutorials/navmeshes).
