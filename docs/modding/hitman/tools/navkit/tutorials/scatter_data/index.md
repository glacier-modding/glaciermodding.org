---
sidebar_position: 12
title: Scatter Data (SCDA)
description: Loading, viewing and building scatter data with NavKit
---

# Scatter Data (SCDA)

**Scatter data** (SCDA) says where the game places scattered meshes, such as tall grass, inside a scatter box. Each scatter container in a scene points at its SCDA through its `m_ScatterData` property.

## Loading scatter data

Scatter data is shown in its scatter box, so open the [scene](/docs/modding/hitman/tools/navkit/tutorials/scenes) that has the box first.

* **File > Open > Scda** opens one or more `.SCDA` files from disk.
* **File > Open > Scda from Rpkg** opens them straight from the game. The SCDAs of the scene's scatter boxes come first, named after their box; every other SCDA in the game follows, by its hash. Pick one or more (Ctrl or Shift click to pick several), and click **Open Scdas**.

![File > Open > Scda from Rpkg](/img/navkit/tutorials/file_open_scda_menu.jpg)

![Load Scda from resource package](/img/navkit/tutorials/open_scda_from_rpkg.jpg)

An SCDA goes in the scatter box whose `m_ScatterData` is the file's hash, or the NavKit scatter box it was built for; otherwise NavKit asks which box to show it in.

## Viewing scatter data

Turn on **View > Show Scda**. Each instance is drawn as a stalk as tall as its size, leaning as it does, and colored by its mesh, inside the outline of its box. Here are two of a forest scene's scatter boxes from above, with the GLB hidden (`ScatterContainer_Grass_Lawn_A` and `ScatterContainer_Rocks_Twigs_A_01`).

![Scatter data loaded from the game](/img/navkit/tutorials/scda_loaded.jpg)

## Building scatter data

NavKit builds the SCDAs of two kinds of scatter boxes:

* **NavKit scatter boxes** that you add to your scene, to scatter a mesh over the ground of your own level.
* **The game's own scatter containers.** When a scene is extracted, each scatter container that links to an SCDA is converted to NavKit scatter data, from the materials it has in the game. Its SCDA is rebuilt under the game's own hash, so it replaces the official one and the container needs no change. The rebuilt SCDA only has plants where the official one has them.

### Adding a NavKit scatter box

1. Copy [`navkit_scatter_box.entity.json`](https://github.com/glacier-modding/NavKit/tree/main/docs/scatter-box) to your mod's chunk folder. It is the template `[assembly:/navkit/templates/navkit_scatter_box.template?/navkit_scatter_box.entitytemplate].pc_entitytype`.
2. Add an entity of that type to your scene, with its position in the middle of the box. Set `m_vSize` (half the box's size), `m_vGlobalSize` (the whole size), `Primitive` (the PRIM to scatter), `m_fDensity`, the size and rotation ranges, and `m_eidParent` to the room the box is in, such as `000_Outside`. Leave `m_ScatterData` out for now. The [README next to the template](https://github.com/glacier-modding/NavKit/tree/main/docs/scatter-box) describes every property.
3. Deploy the mod, start the mission, and [extract the scene](/docs/modding/hitman/tools/navkit/tutorials/extracting_scenes) and build its GLB.
4. Build the SCDAs as described below.
5. Copy the `.SCDA` and `.SCDA.meta.json` files to the same chunk folder, set the box's `m_ScatterData` to the path the log names (`"type": "ZRuntimeResourceID"`, flag `5F`), and deploy again.

Scattered plants are only drawn. To let characters hide in them, add box volumes over them to a `ZAIAreaEntity` (`m_aAreaVolumes`), and that area to the scene's `ZVegetationLVAContextEntity` (`m_Areas`).

### Building

1. Load the scene and its [GLB](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes).
2. Open **Settings > Scda Settings**, and check the boxes to build.

![Scda Settings](/img/navkit/tutorials/scda_settings.jpg)

* **Scatter boxes to build** lists the scene's scatter boxes, with a check box for each.
* **Steepest ground (degrees)**: scatter isn't placed on ground steeper than this.
* **Nothing on water** keeps scatter off water.

3. Click **Build SCDAs**, or choose **Build > Build SCDAs from Scene and GLB**.

NavKit spreads each box's mesh over the GLB's ground inside it, and writes `<hash>.SCDA` and `<hash>.SCDA.meta.json` to the `scda` folder in the output folder. The log names the `m_ScatterData` hash that a new box needs. The built SCDAs are shown in their boxes.

A [Glacier brick export](/docs/modding/hitman/tools/navkit/tutorials/glacier_brick) also builds the SCDAs of the scene's NavKit scatter boxes when a GLB is loaded.
