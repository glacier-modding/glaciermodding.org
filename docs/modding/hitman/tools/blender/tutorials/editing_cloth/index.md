---
sidebar_position: 5
title: Editing Cloth
description: Editing character meshes that use cloth simulation, like jacket tails and ties
---

Some parts of character meshes are simulated as cloth by the game: jacket tails, ties, coats, skirts, scarves. The
cloth is kept when such a mesh is imported and exported, and meshes that follow the cloth can be edited freely. This
works for character meshes from all three games in Hitman: World of Assassination.

This page builds on [Editing Character Meshes](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes/index.md),
which shows how to extract, import and export a character mesh. The example is the same: 47's signature suit,
`00C32AB85F240E67`.

## How cloth works in a prim
Cloth lives inside the `.prim`, in two kinds of mesh:

 * **Cloth cages.** Small, low-detail meshes that the game simulates. In the signature suit these are the first three
   meshes: `00C32AB85F240E67_0` is the tie (20 vertices), and `_1` and `_2` are the jacket. A cage keeps its
   simulation settings (stiffness, damping, how its vertices are connected) in the prim. Cages have a *Cloth ID*
   with the `0x80` bit set (128 or more).
 * **Meshes that follow the cloth.** The detailed meshes you see. Each of their vertices is attached to a quad of a
   cage, and moves with it. In the signature suit these are `_6`, `_7` and `_8` (parts of the jacket) and `_9`
   (the tie).

The vertex color's **blue** channel says how much each vertex follows the cloth: 0 means not at all (it only follows
the bones), 255 means fully, and values in between blend the two.

## 1. Import
Import the mesh as in [Editing Character Meshes](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes/index.md#2-import-the-mesh-with-its-skeleton).
Cloth needs nothing extra. Select a mesh and look at *Prim Properties* in the *Object* tab:

 * *Cloth ID*: usually 0 for meshes without cloth, 128 or more for cages, and a small number for meshes that follow cloth.
 * *Cloth Cages* (meshes that follow cloth only): the cages the mesh follows, by their number (the number at the end
   of the cage's object name). The jacket `_6` shows `2,1`. The add-on fills this in on import.

## 2. Edit the meshes that follow the cloth
Change the jacket, the tie or any other mesh that follows cloth as you would any character mesh: move, add and delete
vertices, and paint weights. On export, the add-on attaches every vertex you moved or added to the nearest quad of
the mesh's cages. Vertices you didn't move keep exactly the attachment they had in the game.

 * **What follows the cloth.** Paint the vertex color's blue channel in *Vertex Paint Mode*, on the `Col` attribute
   (*Object Data* tab > *Color Attributes*). The brush paints every channel, and the game uses the others too, so
   sample the mesh's color first (<kbd>S</kbd> over the mesh) and change only *B* in the brush color. 0 keeps a vertex
   on the bones, 255 makes it follow the cloth fully.
 * **Keep close to the cage.** A vertex more than 10 cm from its cages can't be attached, and follows the bones only.
   The export prints how many vertices it attached, and how many were too far, to Blender's system console
   (*Window > Toggle System Console*).
 * **A new mesh that follows cloth.** Give it a vertex color attribute with blue above 0 where it should follow the
   cloth, and copy *Cloth ID* and *Cloth Cages* from an imported mesh that follows the same cages.

## 3. Keep the cages as they are
Editing the cages themselves isn't supported yet: their simulation data is written back as it was imported. Leave
the cage meshes in the collection, unchanged.

If a cage's vertex count changes, its simulation data no longer fits it: the export drops the cloth of that cage, and
of the meshes that follow it, which then follow the bones only. The console says so.

## 4. Export
Export the collection as in [Editing Character Meshes](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes/index.md#4-export-to-prim).
Nothing extra is needed for cloth.

![47's signature suit, made bulkier in Blender: the jacket tails still swing as he runs](/img/blender/tutorials/editing_cloth/cloth_running.jpg)
