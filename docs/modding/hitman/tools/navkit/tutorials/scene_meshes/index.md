---
sidebar_position: 6
title: Scene Meshes (GLB and Blend)
description: Building, loading, viewing and saving scene meshes with NavKit
---

# Scene Meshes (GLB and Blend)

A **scene mesh** is the geometry of a scene as one 3D model in a `.glb` file. NavKit builds it from the game's meshes, using Blender, and uses it to build the navmesh, AIRG, crowd maps, maps, voxel spaces and scatter data. NavKit can also build a `.blend` file of the scene, to look at or edit the level in Blender.

## Scene Mesh Settings

Before building, check **Settings > Scene Mesh Settings**:

![Scene Mesh Settings](/img/navkit/tutorials/scene_mesh_settings.jpg)

* **Mesh Type for Build**:
  * **Aloc** builds the scene mesh from the game's collision meshes (ALOC). This is what the navmesh should be built from, as it matches where NPCs and 47 can actually walk. Meshes without collision are left out, except water.
  * **Prim** builds it from the visible meshes (PRIM), at the levels of detail picked in **Prim Level of Detail**. Use it to see the level as it looks, or for a Blender scene.
* **Build Type for Blender File**: **Copy** gives each mesh in the `.blend` its own copy of the geometry; **Instance** shares the geometry of meshes that appear more than once, which makes a smaller file and generates faster.
* **Skip Aloc / Prim Extraction from RPKG files**: can be enabled if you've already extracted all the meshes for a level to skip looking up the meshes again, which is slightly faster.
* **Filter meshes to include box**: leave out the meshes outside the scene's pathfinding include boxes.
* **Extract texture TEXT files from RPKG files** and **Apply textures to scene mesh**: with Prim, give the scene mesh the game's textures.

## Building a GLB

1. Load a scene: see [Scenes](/docs/modding/hitman/tools/navkit/tutorials/scenes).
2. Choose **Build > Build GLB from Scene**.

![Build menu](/img/navkit/tutorials/build_menu.jpg)

3. NavKit extracts the meshes from the game's resource packages, has Blender put them together, and loads the result. The log shows the progress, and it takes from a few seconds to a few minutes, depending on the size of the level and whether ALOCs or PRIMs are being used, and whether COPY or INSTANCE mode is enabled.

![A GLB built from a scene, from above](/img/navkit/tutorials/glb_top_view.jpg)

The GLB is shown with the scene's pathfinding boxes. Move the camera around it to check it:

![A GLB built from a scene](/img/navkit/tutorials/glb_built.jpg)

The other build commands are:

* **Build GLB from Navmesh**: a GLB of the loaded navmesh, to look at in another tool.
* **Build Blend from Scene**: a Blender scene of the level. The scene's lights go in a Lights collection, so Blender's Rendered view lights the level as the game does.
* **Build GLB and Blend from Scene**: both at once.

For a scene from Hitman: Absolution, NavKit reads the meshes from the Absolution installation; for one from 007 First Light, from the First Light installation, and it also adds First Light's terrain as ground. Set those folders in NavKit Settings first.

## Loading a GLB

Choose **File > Open > GLB** to load a `.glb` file you saved before, or one you made in another tool. **View > Scene > Show GLB** shows or hides it, and **File > New > Scene Mesh** clears it.

## Saving

* **File > Save > GLB** saves the scene mesh, with its materials and textures.
* **File > Save > Blend** saves the `.blend` file of the last Blender build.

You need a GLB that matches the scene before you can build a navmesh. Keep it in your [project](/docs/modding/hitman/tools/navkit/tutorials/projects) so you don't have to build it again.
