---
sidebar_position: 4
title: Editing Character Meshes
description: Importing, editing and exporting weighted (character) PRIMs
---

Character meshes, like 47's suits, NPC outfits, heads and hands, are *weighted* prims: every vertex is bound to bones
of a skeleton (`.borg`), so the mesh bends with the character's animations. These can be imported with their
skeleton, edited, and exported back as weighted prims. This works for character meshes from all three games in
Hitman: World of Assassination (Hitman 2016, Hitman 2 and Hitman 3).

The example below makes 47's signature suit (the one he wears in missions) bulkier, but the steps are the same for any
character mesh.

| File                    | Hash               | Path in GlacierKit                                                      |
| ----------------------- | ------------------ | ----------------------------------------------------------------------- |
| Mesh (`.prim`)          | `00C32AB85F240E67` | `.../agent47_signaturesuit.wl2/agent47_s2_suit.weightedprim](bodypart).pc_weightedprim` |
| Mesh skeleton (`.borg`) | `00362C7336C3DBF9` | `.../agent47_signaturesuit.wl2/agent47_s2_suit.weightedprim](bodypart).pc_bonerig`      |

:::note
47's signature suit has a second mesh, `007749C5E756ACF0` (`agent47_s2_suit`), which is only used in cutscenes.
Changing it doesn't change the suit in missions.
:::

## 1. Extract the files
Use [GlacierKit](https://github.com/atampy25/glacierkit/releases/latest), with the game selected in its settings
(see [Editing Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md#1-find-and-extract-the-files)
for how to search and extract).

 1. Search for `00C32AB85F240E67`, click it, and click *Extract file*. Save it in an empty folder, keeping the name
    GlacierKit suggests (`00C32AB85F240E67.PRIM`).
 2. In its *References*, click `00362C7336C3DBF9.BORG`, and extract it to the same folder.

To find the mesh of another outfit, search for the outfit, and follow its *References* to the `PRIM`s it uses. A mesh
is weighted when its path ends in `.pc_weightedprim`.

## 2. Import the mesh with its skeleton
 1. Open Blender with this add-on enabled, and delete the default cube, camera and light
    (<kbd>A</kbd>, then <kbd>X</kbd> > *Delete*).
 2. *File > Import > Glacier RenderPrimitive (.prim)*, and select `00C32AB85F240E67.PRIM`.
 3. *Use BoneRig* is ticked, and it shows *Using 00362C7336C3DBF9.BORG*: the add-on finds the `.borg` that the prim's
    `.meta` names, in the same folder. If it's somewhere else, set *BoneRig Path* to it.
 4. Click *Import PRIM Mesh*.

This creates a collection named after the prim, an armature named after the `.borg`, and one mesh object per mesh of
the prim, each with an *Armature* modifier and a vertex group for every bone. All levels of detail are imported on top
of each other: to see only the most detailed one, open the sidebar (<kbd>N</kbd>), go to the *Glacier* tab, and in
*Settings > show LOD* click the first box only.

## 3. Edit the mesh
Edit the meshes as you would any rigged mesh in Blender:

 * **Shape.** In *Edit Mode* or *Sculpt Mode*, move, add or delete vertices. Keep the mesh unposed: the armature has
   to be in its rest pose while you edit, which it is after import.
 * **Weights.** In *Weight Paint Mode*, paint how much each bone moves each vertex. A vertex can follow up to 6
   bones in the game. If it has more, the 6 strongest are kept. Weights are normalized on export, so they don't have
   to add up to 1. A vertex with no weights follows the root bone and won't move with the body.
 * **New meshes.** To add a mesh of your own, put it in the same collection, give it an *Armature* modifier with the
   imported armature as its *Object*, and give it vertex groups named after the bones (*Ctrl + P > With Automatic
   Weights* on the armature does both). Copy its *Prim Properties* (*Object* tab), like *Material ID* and the LOD boxes, from
   an imported mesh that it should look like.

Some meshes of the suit drive or follow cloth (the jacket tails and the tie). See
[Editing Cloth](/docs/modding/hitman/tools/blender/tutorials/editing_cloth/index.md) for what to keep in mind there.

## 4. Export to `.prim`
 1. *File > Export > Glacier RenderPrimitive (.prim)*.
 2. Pick the prim's collection (`00C32AB85F240E67`) in the list at the top of the options, and name the file after the
    prim it replaces: `00C32AB85F240E67.PRIM`.
 3. Click *Export PRIM Mesh*.

A collection is exported as a weighted prim when it was imported as one (*Weighted* in the *Collection* tab's
*Global Prim Properties*), or when its meshes have an *Armature* modifier. The meshes are exported in the armature's
rest pose, whatever pose the armature is in. If the export says the meshes need an *Armature* modifier with the
armature imported from their BoneRig, the meshes aren't bound to an armature imported with the add-on.

Meshes and vertices you didn't change are written back exactly as they were in the game.

To use the mesh in the game, put it in the `content\chunk0` folder of a
[Simple Mod Framework](https://github.com/atampy25/simple-mod-framework) mod, with the original's `.meta` (GlacierKit
saves it with the `.PRIM`) next to it, and deploy the mod.

![47's signature suit, made bulkier in Blender, in game](/img/blender/tutorials/editing_weighted_meshes/weighted_suit.jpg)

### Blend file download

[puffy_cape_thumbs_up.blend](/files/blender/tutorials/animation_weightedprim_cloth/puffy_cape_thumbs_up.blend)