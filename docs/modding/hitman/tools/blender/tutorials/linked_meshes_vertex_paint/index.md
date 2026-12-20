---
sidebar_position: 8
title: Linked Meshes, Vertex Paint and 007 First Light
description: Editing linked PRIMs, VTXD vertex paint, and moving meshes between HITMAN and 007 First Light
---

This page covers three kinds of mesh work that build on importing and exporting PRIMs:

 * **Linked meshes** (`.linkedprim`): props whose parts each follow one bone, like a soda can or the moving parts of
   a gun.
 * **Vertex paint** (`.vtxd`): colours painted on a placed mesh, like the dirt and wear on a car.
 * **007 First Light**: importing its meshes and bone rigs, and exporting meshes for either game.

Use [GlacierKit](https://github.com/atampy25/glacierkit/releases/latest) to find and extract the files (see
[Editing Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md#1-find-and-extract-the-files)
for how to search and extract).

## Linked meshes

A linked mesh is split into parts, and every part follows one bone of its bone rig (`.borg`) as a whole, without
bending. The example is the soda can:

| File                 | Hash               | Path in GlacierKit                                          |
| -------------------- | ------------------ | ----------------------------------------------------------- |
| Mesh (`.prim`)       | `008A3AAABEE74797` | `.../props/food/can_soda_a.wl2?/can_soda_a.linkedprim].pc_linkedprim` |
| Bone rig (`.borg`)   | `009ADEC9F79B7B8A` | `.../props/food/can_soda_a.wl2?/can_soda_a.linkedprim].pc_bonerig`    |

### 1. Import
 1. Extract both files to the same folder.
 2. *File > Import > Glacier RenderPrimitive (.prim)*, select `008A3AAABEE74797.PRIM`, tick *Use BoneRig*, and pick
    `009ADEC9F79B7B8A.BORG` as the *BoneRig Path* (a BORG next to the PRIM is found by itself).

Every mesh gets an Armature modifier, and each vertex is in **one** vertex group: the bone its part follows. The
collection's *Global Prim Properties* show *Linked*.

You can also import without the bone rig. The add-on then keeps each vertex's bone, and exports it back unchanged.

### 2. Edit
Edit the meshes like any other PRIM. To make a part follow another bone, select its vertices in Edit Mode, remove them
from their vertex group, and assign them to the other bone's group (*Object Data Properties > Vertex Groups >
Assign*). New vertices need a vertex group too; vertices without one follow the root bone.

:::caution
Every triangle has to follow one bone: all three of its vertices must be in the same vertex group. The export stops
with an error otherwise. Linked meshes can follow the first 96 bones of a rig.
:::

### 3. Export
*File > Export > Glacier RenderPrimitive (.prim)*, and pick the collection in the dropdown. The add-on exports
a linked PRIM when the collection was imported from one, or when a mesh's *Sub-Type* (in the mesh's *Prim Properties*) is
*Linked*. It sorts the triangles by bone, and builds the bone table and the collision of each bone the way the game
does.

## Vertex paint

A VertexData (`.vtxd`) has a colour for every vertex of every mesh of a PRIM. The entity that places the PRIM refers
to it, so the same mesh can look different wherever it is placed. The example is a car and its paint:

| File                 | Hash               | Path in GlacierKit                                          |
| -------------------- | ------------------ | ----------------------------------------------------------- |
| Mesh (`.prim`)       | `00741DCA37D40673` | `.../vehicles/geometry/french_sedan_a/french_sedan_a.wl2?/french_sedan_a.prim].pc_prim` |
| Vertex paint (`.vtxd`) | `00F78B0002A8F615` | `[assembly:/runtimeresources/vertexpaint/_pro/vehicles/templates/vehicles_france_a/avance_pongo_1800cc_sedan_a_...vertexdata].pc_vertexdata` |

### 1. Import
 1. Import the PRIM as usual.
 2. Click its collection in the Outliner so it is the active collection.
 3. *File > Import > Glacier VertexData (.vtxd)*, and select the VTXD.

Each mesh gets a colour attribute named **VTXD**. To see it, pick it in *Object Data Properties > Color Attributes*,
and set the viewport shading's *Color* to *Attribute*.

### 2. Edit
Paint the **VTXD** attribute in Vertex Paint mode, with **VTXD** as the active colour attribute. The mesh's own
colours stay in its *Col* attribute.

### 3. Export
Either:
 * export the PRIM with *Export vertex paint (.vtxd)* ticked, which saves the VTXD beside the PRIM with the same name,
   or
 * make the collection active and use *File > Export > Glacier VertexData (.vtxd)*.

The VTXD has one colour per vertex of the exported PRIM, in the same order. When you change the mesh itself, use the
VTXD with the PRIM exported from the same collection. Meshes without a **VTXD** attribute get white.

## 007 First Light

The add-on reads and writes PRIMs (static, weighted and linked meshes, with their cloth) and bone rigs (`.borg`) of 007
First Light as well as HITMAN's, and converts between them.

### Import
Import them as usual: the add-on detects the game. The collection's *Global Prim Properties* show the game in
*Game*, and armatures imported from a BORG remember it too.

### Export
The *Export PRIM* dialog has a *Game* option:

 * *Collection's*: the game the collection's PRIM was imported from (the default),
 * *HITMAN* or *007 First Light*: save it for that game instead.

The *Export BORG* dialog has the same option, defaulting to the game of the armature's BORG.

Differences between the games that matter when converting:

| | HITMAN | 007 First Light |
| --- | --- | --- |
| Bones a weighted vertex can follow | up to 6 | 3, or 4 for meshes that use a fourth |
| Bones of a weighted mesh | the first 255 of its rig | the first 1024 of its rig |
| Face poses and look-at constraints in the BORG | yes | no, it has twist constraints instead |

The export keeps the strongest bones of each vertex when it has to drop some. Many First Light characters use bones
past the 255th, so their meshes need a HITMAN rig before they can be exported for HITMAN; the export stops with an error
naming the bone otherwise.

Meshes read from a First Light PRIM keep data the add-on doesn't edit, so an unchanged First Light mesh exports back
exactly as it was. New meshes get the game's defaults for it.
