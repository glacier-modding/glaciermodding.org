---
sidebar_position: 11
title: Fitting Outfits in the Running Game
description: Moving and reshaping outfit parts, and moving other entities, of the running game from Blender, with ZHMModSDK's Editor mod
---

The add-on can connect to [ZHMModSDK's Editor mod](/docs/modding/hitman/tools/zhmmodsdk/editor). Move a jacket in Blender
and it moves on the character in the running game, and the other way around. Reshape it, and you see that in the game
right away too. Once it fits, export the mesh.

:::note
This needs a version of ZHMModSDK newer than v4.2.1.
:::

## Blender or GlacierKit?
GlacierKit can connect to the Editor too. Which one to use depends on the part:

| Part | Use | Why |
| ---- | --- | --- |
| Attached to one bone: hats, badges, radios, glasses | [GlacierKit](/docs/modding/hitman/tools/zhmmodsdk/editor#outfit-parts) | The outfit saves where the part is. The mesh stays the same, so other outfits can use it in another place. |
| Bends with the body: jackets, trousers, shoes, heads | Blender | The game ignores a position saved on these, so the mesh itself has to change. You can also reshape it where it clips. |

## Fitting a part
 1. In the game, select the outfit part with the Editor, as in
    [Outfit parts](/docs/modding/hitman/tools/zhmmodsdk/editor#outfit-parts).
 2. In Blender, open the sidebar (<kbd>N</kbd>), *Glacier* tab, *Editor Connection* panel, and click *Connect*. The panel
    shows the part's name and the hash of its `PRIM`, with a button to copy it.
 3. Extract that `PRIM` and its `BORG`, and import it with its skeleton, as in
    [Character Meshes](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes).
 4. Select all of its meshes, but not the armature, and click *Link to Selected Entity*. The meshes get one parent, an
    empty that is linked to the part.
 5. Move, rotate or scale the empty. The part follows in the game. If you move the part with the Editor's gizmo, the empty
    follows in Blender.
 6. Reshape the meshes in *Edit Mode* or *Sculpt Mode*. The game shows every change while you make it.
 7. [Export the mesh](/docs/modding/hitman/tools/blender/tutorials/editing_weighted_meshes#4-export-to-prim) and deploy
    it. The export puts the empty's position, rotation and scale into the mesh.

![The Editor Connection panel, linked to a guard's jacket](/img/blender/tutorials/editor_connection/panel.png)

![A guard before and after reshaping the jacket in Blender, in the running game](/img/blender/tutorials/editor_connection/reshaped.jpg)

 * Nothing is saved until you export. Restarting the mission puts the original mesh back. Then rebuild the entity tree in
   the Editor and click *Send to Game* to continue.
 * The game shows moved vertices only. Added and deleted geometry, weights, UVs, materials, and modifiers that you haven't
   applied show up after you export and deploy.
 * Each level of detail is a mesh of its own. Up close, the game shows the most detailed one. The others keep their old
   shape until you change them too.
 * Moving things goes both ways, but shapes only go from Blender to the game.
 * If you export with the original's hash, every outfit that uses the mesh changes. To change one outfit only, give the
   mesh a new hash, and use that in the outfit.

## Other entities
Anything else you can select with the Editor can be linked too, such as a prop or a hat. Select one object in Blender, or
an empty, and click *Link to Selected Entity*. *Space* is what the object's place in Blender is relative to in the game:
*World* for things that stand in the level, and *Parent* for things that are attached to something, such as a hat to a
head.

These changes are saved with GlacierKit, not with a mesh: see
[Syncing with GlacierKit](/docs/modding/hitman/tools/zhmmodsdk/editor#syncing-with-glacierkit).

## The buttons

| Button | Does |
| ------ | ---- |
| *Get from Game* | Moves the object to where its entity is |
| *Send to Game* | Moves the entity to where the object is, and gives an outfit part the shape of its meshes |
| *Select in Game* | Selects the entity in the Editor |
| *Unlink* | Ends the link. Both stay where they are. |

If you copy a linked object, only the first one by name moves the entity.
