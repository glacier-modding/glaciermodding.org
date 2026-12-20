---
sidebar_position: 11
title: Voxel Spaces (VOXL)
description: Loading, viewing, building and saving voxel spaces with NavKit
---

# Voxel Spaces (VOXL)

A **voxel space** (VOXL) is the navigation data of flying agents, such as drones. It belongs to a `ZVoxelSpaceEntity` in the scene, and holds a sparse voxel octree of the free air in the entity's box: which parts of the box are open, how much room each has, and which open cells touch, so that agents can plan routes through the air.

## Loading voxel spaces

* **File > Open > Voxl** opens one or more `.VOXL` files from disk, adding them to those already loaded.
* **File > Open > Voxl from Rpkg** opens them straight from the game. Filter the list, pick one or more (Ctrl or Shift click to pick several), and click **Open Voxls**. Here is the `scene_greentini_underground` voxel space of the `opulent` location:

![Load Voxl from resource package](/img/navkit/tutorials/open_voxl_from_rpkg.jpg)

A VOXL holds no position of its own. NavKit draws it in the box of the loaded scene's `ZVoxelSpaceEntity` that uses it (a file named by its hash, such as `00C30495ACD7992A.VOXL`, is matched by that hash), or in the scene's only voxel space. Without a scene that has one, it is drawn at the origin, so open the scene first.

## Viewing voxel spaces

The **View > Voxl** submenu has two options:

![View > Voxl menu](/img/navkit/tutorials/view_voxl_menu.jpg)

* **Show Voxl** draws each voxel space's box, and the faces where its free air meets blocked voxels. The faces are colored by how much room there is: red where the nearest blocked voxel is one voxel away, through yellow, to green where it is eight or more away. Here is that voxel space from above, drawn at the origin because its scene isn't loaded:

![A voxel space loaded from the game](/img/navkit/tutorials/voxl_loaded.jpg)

* **Show Voxl Neighbour Links** draws a line between each pair of open cells that touch: the graph that flying agents plan their routes on.

![A voxel space with its neighbour links](/img/navkit/tutorials/voxl_neighbour_links.jpg)

## Building voxel spaces

1. Load a [scene](/docs/modding/hitman/tools/navkit/tutorials/scenes) that has voxel spaces (`ZVoxelSpaceEntity`), and its [GLB](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes).
2. Choose **Build > Build Voxls from Scene and GLB**.

NavKit builds a VOXL for each of the scene's voxel spaces, replacing earlier builds of the same one. It blocks the voxels inside each box that the GLB's triangles touch, as the game does, then builds the octree of the free air, its clearances, and the links between neighbouring cells. The voxel size comes from the voxel space's bake options, or 0.5 m when the scene doesn't say.

## Saving voxel spaces

Choose **File > Save > Voxl** to save a loaded or built VOXL. A built VOXL is not kept in a [project](/docs/modding/hitman/tools/navkit/tutorials/projects) until it is saved, or the project is exported with **File > Export > Project**. **File > New > Voxl** clears all loaded voxel spaces.
