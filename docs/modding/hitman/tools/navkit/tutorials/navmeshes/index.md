---
sidebar_position: 7
title: Navmeshes (NAVP and NMSH)
description: Loading, viewing, building, editing and saving navmeshes with NavKit
---

# Navmeshes (NAVP and NMSH)

A **navmesh** says where NPCs can walk. HITMAN 3 and 007 First Light keep it in a NAVP file, and Hitman: Absolution in an NMSH file. NavKit can open, build, edit and save both. A mission uses its navmesh through the `m_NavpowerResourceID` property of its pathfinder configuration entity: see [Using NavKit](/docs/modding/hitman/guides/customcampaigns/using_navkit).

## Loading a navmesh

* **File > Open > Navmesh** opens a `.NAVP` or `.NMSH` file from disk.
* **File > Open > Navmesh from Rpkg** opens one straight from the game. Type part of the mission's name in the box at the top to filter the list, pick a navmesh and click **Open Navp**:

![Load Navp from resource package](/img/navkit/tutorials/open_navp_from_rpkg.jpg)

* **File > Open > Navmesh from Absolution** opens one of Hitman: Absolution's level navmeshes, by level. It needs the Absolution Directory in NavKit Settings.

The status text says which navmesh is loaded and which game it is for.

## Viewing a navmesh

Here is the navmesh of Hawke's Bay, loaded from the game:

![A navmesh loaded from the game](/img/navkit/tutorials/navp_loaded.jpg)

Walkable areas are drawn in green, with their edges in a lighter green. Stairs (Steps areas) are drawn in yellow. Click an area with the left mouse button to select it: the status text shows its index, and the log describes it.

![A navmesh up close](/img/navkit/tutorials/navp_sheep.jpg)

The **View > Navmesh** submenu has the navmesh's view options:

![View > Navmesh menu](/img/navkit/tutorials/view_navmesh_menu.jpg)

* **Show Navmesh** shows or hides the navmesh.
* **Show Navmesh Indices** draws each area's index.
* **Show KD Tree** draws the k-d tree of the selected area.
* **Show Exclusion Boxes**, **Show Planner Excluded Bridge Boxes** and **Show Seed Points** draw the scene's pathfinding boxes and seed points.
* **Z Render Offset** raises the navmesh a little, so that it isn't hidden by the floor of the GLB.
* **Show Recast Debug Info** draws Recast's working geometry from the last build.

## Building a navmesh

A navmesh is built from a scene and its GLB.

1. Load or extract a [scene](/docs/modding/hitman/tools/navkit/tutorials/scenes), and build or load its [GLB](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes). Build the GLB with the **Aloc** mesh type, so that the navmesh follows the game's collision.
2. Check the **Recast Settings** (below).
3. Choose **Build > Build Navmesh from GLB and Scene**.

NavKit builds the navmesh with [Recast](https://github.com/recastnavigation/recastnavigation), then removes every area that can't be reached from one of the scene's **seed points**, so that rooftops and the insides of walls aren't kept. The log shows how many areas it kept:

![A navmesh built from a scene](/img/navkit/tutorials/navmesh_built.jpg)

The scene's **pathfinding boxes** decide where the navmesh is built:

* **Include boxes** (`ZPFBoxEntity` with type `PFBT_INCLUDE_MESH_COLLISION`) mark the parts of the level to build. Without any, the whole scene mesh is used.
* **Exclusion boxes** (type `PFBT_EXCLUDE_MESH_COLLISION`), drawn in red, mark the parts to leave out.
* **Seed points** (`ZPFSeedPoint`) are places NPCs can walk from. Put one in each part of the level that should have a navmesh.

For a scene from Hitman: Absolution, the areas also get Absolution's region masks: an area in one of the level's region boxes gets that box's mask, and is drawn in blue. Save it with **File > Save > Nmsh** to keep the masks.

### Recast Settings

**Settings > Recast Settings** sets how the navmesh is built:

![Recast Settings](/img/navkit/tutorials/recast_settings.jpg)

* **Cell Size** and **Cell Height**: how finely the level is sampled. Smaller values follow the geometry more closely, but take longer to build.
* **Agent Height**, **Agent Radius**, **Max Climb** and **Max Slope**: the size of an NPC, the highest step it can climb, and the steepest slope it can walk up. The navmesh keeps **Agent Radius** away from walls.
* **Min Region Size** and **Merged Size**: small regions are removed, and regions smaller than the merged size are merged into their neighbours.
* **Max Edge Len**, **Max Edge Err** and **Verts Per Poly**: the shape of the navmesh's areas.
* **Sample Dist** and **Max Sample Err**: the detail mesh that follows the floor's height.
* **Tile Size**: the size of the tiles the level is built in.
* **Partitioning**: Watershed, Monotone or Layers, Recast's ways to split the walkable surface into regions.
* **Filtering**: removes overhangs the agent can't stand under, ledges, and areas too low for the agent.

## Editing a navmesh

Select an area with the left mouse button, then use the **Edit** menu:

* **Stairs Area** marks the area as stairs, or clears its stairs flag.
* **Planner Excluded Area** excludes the area from the planner's pathfinding, or clears the flag.

## Saving a navmesh

* **File > Save > Navp** saves it as a NAVP, for HITMAN 3 (or for the game it was loaded from).
* **File > Save > Nmsh** saves it as a Hitman: Absolution NMSH. Stairs areas become stairs polygons.

**File > New > Navmesh** clears the loaded navmesh, and **Build > Build GLB from Navmesh** makes a GLB of it, to look at in another tool.

Next, build an [AIRG](/docs/modding/hitman/tools/navkit/tutorials/airgs) from the navmesh.
