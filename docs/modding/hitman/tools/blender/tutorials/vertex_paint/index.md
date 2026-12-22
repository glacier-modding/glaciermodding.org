---
sidebar_position: 9
title: Vertex Paint
description: Importing, painting and exporting VTXD vertex paint
---

Vertex paint (`.vtxd`) is colours painted on a placed mesh, like the dirt and wear on a car.

Use [GlacierKit](https://github.com/atampy25/glacierkit/releases/latest) to find and extract the files (see
[Editing Animations](/docs/modding/hitman/tools/blender/tutorials/editing_animations/index.md#1-find-and-extract-the-files)
for how to search and extract).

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
