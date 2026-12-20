---
sidebar_position: 1
title: Tutorials
description: Tutorials for NavKit
---

# Index

These tutorials walk through NavKit one part at a time. Start with setup, then extract a scene from the game, and then go through the file types you need for your map.

* ## [Setup and Configuration](/docs/modding/hitman/tools/navkit/tutorials/setup_and_config/index.md)
* ## [Extracting a Scene](/docs/modding/hitman/tools/navkit/tutorials/extracting_scenes/index.md)
* ## [Projects](/docs/modding/hitman/tools/navkit/tutorials/projects/index.md)
* ## [Scenes](/docs/modding/hitman/tools/navkit/tutorials/scenes/index.md)
* ## [Scene Meshes (GLB and Blend)](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes/index.md)
* ## [Navmeshes (NAVP and NMSH)](/docs/modding/hitman/tools/navkit/tutorials/navmeshes/index.md)
* ## [AI Reasoning Grids (AIRG)](/docs/modding/hitman/tools/navkit/tutorials/airgs/index.md)
* ## [Crowd Maps (CRMD)](/docs/modding/hitman/tools/navkit/tutorials/crowd_maps/index.md)
* ## [2D Maps (GFXF and GFX)](/docs/modding/hitman/tools/navkit/tutorials/maps/index.md)
* ## [Voxel Spaces (VOXL)](/docs/modding/hitman/tools/navkit/tutorials/voxel_spaces/index.md)
* ## [Scatter Data (SCDA)](/docs/modding/hitman/tools/navkit/tutorials/scatter_data/index.md)
* ## [Exporting a Glacier Brick](/docs/modding/hitman/tools/navkit/tutorials/glacier_brick/index.md)
* ## [Exporting a HITMAN 3 Mod](/docs/modding/hitman/tools/navkit/tutorials/hitman3_mod/index.md)
* ## [Bulk Generation Tool](/docs/modding/hitman/tools/navkit/tutorials/bulk_generation_tool/index.md)

## File types at a glance

| File | What it is | Open | Build | Save |
| --- | --- | --- | --- | --- |
| `.nav.json` scene | The level's meshes, rooms, volumes, crowds and other entities, extracted from the game | File > Open > Scene | Extract > Extract Scene from game | File > Save > Scene |
| `.glb` scene mesh | The level's geometry as one 3D mesh | File > Open > GLB | Build > Build GLB from Scene | File > Save > GLB |
| `.blend` | The level as a Blender scene | | Build > Build Blend from Scene | File > Save > Blend |
| `.NAVP` / `.NMSH` navmesh | Where NPCs can walk | File > Open > Navmesh | Build > Build Navmesh from GLB and Scene | File > Save > Navp / Nmsh |
| `.AIRG` | The AI reasoning grid of waypoints NPCs use to reason about the level | File > Open > Airg | Build > Build Airg from Navmesh and GLB | File > Save > Airg |
| `.CRMD` crowd map | Where crowds can walk and which way they flow | File > Open > Crmd | Build > Build All Crmds from Scene, Navmesh and GLB | File > Save > Crmd |
| `.GFXF` / `.GFX` map | The 2D map shown in the menu and on the in-game map | File > Open > Gfxf / Gfx | Build > Build GFX from Scene, Navmesh and GLB | File > Save > Gfxf / Gfx |
| `.VOXL` voxel space | The free air that flying agents such as drones find their way through | File > Open > Voxl | Build > Build Voxls from Scene and GLB | File > Save > Voxl |
| `.SCDA` scatter data | Where scattered meshes such as tall grass are placed | File > Open > Scda | Build > Build SCDAs from Scene and GLB | Written by the build |
| `.nvproj.json` project | The list of files you are working on, with your settings | File > Open > Project | | File > Save Project |

NavKit also has a built in help file with a page for every menu command. Open it with Help > Help Contents.
