---
sidebar_position: 8
title: AI Reasoning Grids (AIRG)
description: Loading, viewing, building, editing and saving AI reasoning grids with NavKit
---

# AI Reasoning Grids (AIRG)

An **AI reasoning grid** (AIRG) is a grid of waypoints over the walkable parts of a level, with what each waypoint can see. NPCs use it to search for 47, find cover and decide where to go. A mission uses its AIRG through the `m_pGrid` property of its AI reasoning grid entity: see [Using NavKit](/docs/modding/hitman/guides/customcampaigns/using_navkit).

## Loading an AIRG

* **File > Open > Airg** opens an `.AIRG` file of HITMAN 3 or Hitman: Absolution from disk.
* **File > Open > Airg from Rpkg** opens one straight from the game. Filter the list by typing part of the mission's name, pick an AIRG and click **Open Airg**:

![Load Airg from resource package](/img/navkit/tutorials/open_airg_from_rpkg.jpg)

* **File > Open > Airg from Absolution** opens one of Hitman: Absolution's AI grids, by level. A level has up to seven, each for a part of it. It needs the Absolution Directory in NavKit Settings.

## Viewing an AIRG

The AIRG's waypoints and the connections between them are drawn in blue, here over the navmesh of Hawke's Bay:

![An AIRG over its navmesh](/img/navkit/tutorials/navp_and_airg_sheep.jpg)

Click a waypoint with the left mouse button to select it: the status text shows its index, and the log describes it.

The **View > Airg** submenu has the AIRG's view options:

![View > Airg menu](/img/navkit/tutorials/view_airg_menu.jpg)

* **Show Airg** shows or hides the AIRG.
* **Show Airg Indices** draws the index of each cell and waypoint.
* **Show Grid** draws the grid the AIRG is built on.
* **Show Recast Debug Info** draws Recast's working geometry from the last AIRG build.
* **Airg Cell** colors the AIRG's cells by the data they hold: **None**, **Area Bitmap**, **Vision Data** (what the selected waypoint can see), **Layer**, or **Dead End** (red for dead ends, green for the others).

## Building an AIRG

An AIRG is built from a navmesh and its GLB.

1. Load or build a [navmesh](/docs/modding/hitman/tools/navkit/tutorials/navmeshes), and load or build the [GLB](/docs/modding/hitman/tools/navkit/tutorials/scene_meshes) of the same level.
2. Check the **Airg Settings** (below).
3. Choose **Build > Build Airg from Navmesh and GLB**.

NavKit places the waypoints on the navmesh, connects them, and works out what each one can see and which are dead ends. For a large level this takes a minute or so; the log shows its progress and how many waypoints it built:

![An AIRG built from a navmesh](/img/navkit/tutorials/airg_built.jpg)

### Airg Settings

**Settings > Airg Settings** sets the grid that the waypoints are placed on:

![Airg Settings](/img/navkit/tutorials/airg_settings.jpg)

* **Spacing**: the distance between waypoints, 2.25 by default, as in the game's own AIRGs.
* **X Offset** and **Z Offset**: move the grid, to line it up with the level.

## Editing an AIRG

Select a waypoint, then use the **Edit** menu:

* **Connect Airg Waypoint Mode**: click another waypoint to connect it to the selected one.
* **Disconnect Airg Waypoint Mode**: click a connected waypoint to remove its connection.

## Saving an AIRG

Choose **File > Save > Airg**. An AIRG opened from Hitman: Absolution is saved as an Absolution AIRG, which HITMAN 3 does not read.

**File > New > Airg** clears the loaded AIRG.
